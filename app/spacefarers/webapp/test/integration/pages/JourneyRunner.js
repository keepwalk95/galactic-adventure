sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"galactic/adventure/spacefarers/test/integration/pages/SpacefarersList.gen",
	"galactic/adventure/spacefarers/test/integration/pages/SpacefarersObjectPage.gen"
], function (JourneyRunner, SpacefarersListGenerated, SpacefarersObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('galactic/adventure/spacefarers') + '/test/flpSandbox.html#galacticadventurespacefarers-tile',
        pages: {
			onTheSpacefarersListGenerated: SpacefarersListGenerated,
			onTheSpacefarersObjectPageGenerated: SpacefarersObjectPageGenerated
        },
        async: true
    });

    return runner;
});

