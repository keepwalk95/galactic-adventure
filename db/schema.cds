namespace galactic.adventure;

using { cuid, managed } from '@sap/cds/common';

entity Spacefarers : cuid, managed {
    firstName : String(100) not null;
    lastName : String(100) not null;
    emailAddress : String(255) not null;
    stardustCollection : Integer default 0;
    wormholeNavigationSkill : Integer default 0;
    spacesuitColor : String(100);

    originPlanet : Association to Planets;
    department : Association to Departments;
    position : Association to Positions;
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