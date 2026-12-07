namespace galactic.adventure;

using { cuid, managed } from '@sap/cds/common';

@assert.unique: { uniqueEmail: [emailAddress] }
entity Spacefarers : cuid, managed {
    firstName : String(100) not null;
    lastName : String(100) not null;

    @mandatory
    @assert.format: '^[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+$'
    emailAddress : String(255) not null;
    
    stardustCollection : Integer default 0;
    wormholeNavigationSkill : Integer default 0;
    spacesuitColor : String(100);

    @mandatory
    @assert.target
    @Common.Text: (originPlanet.name)
    @Common.TextArrangement: #TextOnly
    originPlanet : Association to Planets not null;

    @mandatory
    @assert.target
    @Common.Text: (department.name)
    @Common.TextArrangement: #TextOnly
    department : Association to Departments not null;

    @mandatory
    @assert.target
    @Common.Text: (position.name)
    @Common.TextArrangement: #TextOnly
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