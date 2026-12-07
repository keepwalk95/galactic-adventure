import cds from '@sap/cds';
import { sendWelcomeEmail } from './mail-service.js';
import { isValidStardust, isValidNavigationSkill, addStarterBonus } from './lib/galactic-adventure-rules.js';

const LOG = cds.log('galactic-adventure-service');

export default class GalacticAdventureService extends cds.ApplicationService {
  async init() {

        this.before('CREATE', 'Spacefarers', req => {
            // Administrator is not restricted to a specific planet
            if (req.user.is('GalacticAdmin')) return;

            const userPlanetId = req.user.attr.originPlanet;
            const requestedPlanetId = req.data.originPlanet_ID;

            // Regular users may only create spacefarers on their own planet
            if (!userPlanetId || userPlanetId !== requestedPlanetId) {
                req.reject(403, 'You cannot assign a spacefarer to this planet.');
            }
        });

        this.before('UPDATE', 'Spacefarers', async req => {
            // Administrator is not restricted to a specific planet
            if (req.user.is('GalacticAdmin')) return;

            const requestedPlanetId = req.data.originPlanet_ID;

            // If the payload doesn't contain the origin plant ID
            if (requestedPlanetId === undefined) return;

            // Select current object's origin plant value
            const currentSpacefarer = await cds.db.run(cds.ql.SELECT.one.from(req.subject).columns('originPlanet_ID'));

            if (!currentSpacefarer) {
                return req.reject(404, 'Spacefarer not found.');
            }

            if (requestedPlanetId !== currentSpacefarer.originPlanet_ID) {
                return req.reject(403, 'Only an administrator can change the origin planet.');
            }
        });

        // Validate attributes before persisting the spacefarer
        this.before(['CREATE', 'UPDATE'], 'Spacefarers', req => {
            const { stardustCollection, wormholeNavigationSkill } = req.data;

            // Set default value if the star dust value is not specified
            if (stardustCollection !== undefined && !isValidStardust(stardustCollection)) {
                req.error(400, 'Invalid stardust collection value.');
            }

            // Set default value if the navigation skill value is not specified
            if (wormholeNavigationSkill !== undefined && !isValidNavigationSkill(wormholeNavigationSkill)) {
                req.error(400, 'Invalid navigation skill value.');
            }

            if (req.event === 'CREATE' && !req.errors?.length) {
                Object.assign(req.data, addStarterBonus(req.data));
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