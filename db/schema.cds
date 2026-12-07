namespace galactic.adventure;

using { cuid, managed } from '@sap/cds/common';

@assert.unique: { uniqueEmail: [emailAddress] }
entity Spacefarers : cuid, managed {
    firstName : String(100) not null;
    lastName : String(100) not null;
    emailAddress : String(255) not null;
    
    stardustCollection : Integer default 0;
    wormholeNavigationSkill : Integer default 0;
    spacesuitColor : String(100);

    originPlanet : Association to Planets not null;
    department : Association to Departments not null;
    position : Association to Positions not null;
}

entity Planets : cuid {
    name : String(100) not null;
}

entity Departments : cuid {
    name : String(100) not null;
}

entity Positions : cuid {
    name : String(100) not null;
}