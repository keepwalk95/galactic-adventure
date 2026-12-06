using { galactic.adventure as db } from '../db/schema';

@path: '/galactic-adventure'
@requires: ['GalacticUser', 'GalacticAdmin']
service GalacticAdventureService {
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
    entity Planets as projection on db.Planets;

    @readonly
    entity Departments as projection on db.Departments;
    
    @readonly
    entity Positions as projection on db.Positions;
}