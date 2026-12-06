sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"galactic/asventure/spacefarers/test/integration/pages/SpacefarersList.gen",
	"galactic/asventure/spacefarers/test/integration/pages/SpacefarersObjectPage.gen"
], function (JourneyRunner, SpacefarersListGenerated, SpacefarersObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('galactic/asventure/spacefarers') + '/test/flpSandbox.html#galacticasventurespacefarers-tile',
        pages: {
			onTheSpacefarersListGenerated: SpacefarersListGenerated,
			onTheSpacefarersObjectPageGenerated: SpacefarersObjectPageGenerated
        },
        async: true
    });

    return runner;
});

