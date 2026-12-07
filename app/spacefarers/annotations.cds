using GalacticAdventureService as service from '../../srv/galactic-adventure-service';

annotate service.Spacefarers with {
    firstName               @Common.Label: 'First Name';
    lastName                @Common.Label: 'Last Name';
    emailAddress            @Common.Label: 'Email Address';
    stardustCollection      @Common.Label: 'Stardust Collection';
    wormholeNavigationSkill @Common.Label: 'Navigation Skill';
    spacesuitColor          @Common.Label: 'Spacesuit Color';

    originPlanet @Common.Label: 'Origin Planet'
                 @Common.Text: (originPlanet.name)
                 @Common.TextArrangement: #TextOnly;

    department   @Common.Label: 'Department'
                 @Common.Text: (department.name)
                 @Common.TextArrangement: #TextOnly;

    position     @Common.Label: 'Position'
                 @Common.Text: (position.name)
                 @Common.TextArrangement: #TextOnly;
};

annotate service.Spacefarers with @(
    UI.HeaderInfo: {
        TypeName: 'Spacefarer',
        TypeNamePlural: 'Spacefarers',
        Title: {
            Value: (firstName || ' ' || lastName)
        },
        Description: {
            Value: emailAddress
        }
    }
);

annotate service.Spacefarers with @(
    UI.LineItem: [
        { Value: firstName },
        { Value: lastName },
        { Value: emailAddress },
        { Value: stardustCollection },
        { Value: spacesuitColor }
    ],

    UI.SelectionFields: [
        firstName,
        lastName,
        emailAddress,
        stardustCollection,
        spacesuitColor
    ]
);

annotate service.Spacefarers with @(
    UI.FieldGroup #PersonalInformation: {
        Data: [
            { Value: firstName },
            { Value: lastName },
            { Value: emailAddress },
            { Value: originPlanet_ID }
        ]
    },

    UI.FieldGroup #CosmicAttributes: {
        Data: [
            { Value: stardustCollection },
            { Value: wormholeNavigationSkill },
            { Value: spacesuitColor }
        ]
    },

    UI.FieldGroup #OrganizationalInformation: {
        Data: [
            { Value: department_ID },
            { Value: position_ID }
        ]
    },

    UI.Facets: [
        {
            $Type: 'UI.ReferenceFacet',
            ID: 'PersonalInformation',
            Label: 'Personal Information',
            Target: '@UI.FieldGroup#PersonalInformation'
        },
        {
            $Type: 'UI.ReferenceFacet',
            ID: 'CosmicAttributes',
            Label: 'Cosmic Attributes',
            Target: '@UI.FieldGroup#CosmicAttributes'
        },
        {
            $Type: 'UI.ReferenceFacet',
            ID: 'OrganizationalInformation',
            Label: 'Organizational Information',
            Target: '@UI.FieldGroup#OrganizationalInformation'
        }
    ]
);

annotate service.Planets with @cds.odata.valuelist;
annotate service.Planets with {
    ID   @UI.Hidden;
    name @Common.Label: 'Planet';
};

annotate service.Departments with @cds.odata.valuelist;
annotate service.Departments with {
    ID   @UI.Hidden;
    name @Common.Label: 'Department';
};

annotate service.Positions with @cds.odata.valuelist;
annotate service.Positions with {
    ID   @UI.Hidden;
    name @Common.Label: 'Position';
};