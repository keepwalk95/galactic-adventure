import cds from '@sap/cds';
import { sendWelcomeEmail } from './mail-service.js'
import { isValidStardust, isValidNavigationSkill, addStarterBonus } from './lib/galactic-adventure-rules.js';

const LOG = cds.log('galactic-adventure-service');

export default class GalacticAdventureService extends cds.ApplicationService {
  async init() {
        const { Spacefarers } = this.entities;

        // Enforce planet-based authorization for spacefarer assignments
        this.before(['CREATE', 'UPDATE'], 'Spacefarers', req => {
            // Administrator is not restricted to a specific planet
            if (req.user.is('GalacticAdmin')) return;

            const requestedPlanetId = req.data.originPlanet_ID;

            // Only administrator may changes an existing planet assignment
            if (req.event === 'UPDATE') {
                if (requestedPlanetId !== undefined) {
                    req.reject(403, 'Only administrator can change the origin planet.');
                }
                return;
            }

            const userPlanetId = req.user.attr.originPlanet;

            // Regular users may only create spacefarers on their own planet
            if (!requestedPlanetId || userPlanetId !== requestedPlanetId) {
                req.reject(403, 'You cannot assign a spacefarer to this planet.');
            }
        });

        // Validate attributes before persisting the spacefarer
        this.before(['CREATE', 'UPDATE'], 'Spacefarers', req => {
            const { stardustCollection, wormholeNavigationSkill } = req.data;

            // Set default value if the star dust value is not specified
            if (!isValidStardust(stardustCollection)) {
                req.error(400, 'Invalid stardust collection value.');
            }

            // Set default value if the navigation skill value is not specified
            if (!isValidNavigationSkill(wormholeNavigationSkill)) {
                req.error(400, 'Invalid navigation skill value.');
            }

            if (req.event === 'CREATE' && !req.errors?.length) {
                Object.assign(req.data, addStarterBonus(req.data))
            }
        });

        this.after('CREATE', 'Spacefarers', (_, req) => {
            // Send the welcome email only after a successful transaction commit
            req.on('succeeded', async () => {
                try {
                    await sendWelcomeEmail(req.data);
                } catch (error) {
                    LOG.error('Failed to send welcome email', error);
                }
            });
        });

        return super.init();
    }
}