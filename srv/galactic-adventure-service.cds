using { galactic.adventure as db } from '../db/schema';

@path: '/galactic-adventure'
@requires: ['GalacticUser', 'GalacticAdmin']
service GalacticAdventureService {
    @odata.draft.enabled
    @restrict: [
        {
            grant: '*',
            to: 'GalacticUser',
            where: 'originPlanet_ID = $user.originPlanet'
        },
        {
            grant: '*',
            to: 'GalacticAdmin'
        }
    ]
    entity Spacefarers as projection on db.Spacefarers;

    @readonly
    @cds.odata.valuelist
    entity Planets as projection on db.Planets;

    @readonly
    @cds.odata.valuelist
    entity Departments as projection on db.Departments;
    
    @readonly
    @cds.odata.valuelist
    entity Positions as projection on db.Positions;
}