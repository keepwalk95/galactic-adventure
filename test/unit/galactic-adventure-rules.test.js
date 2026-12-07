import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { isValidStardust, isValidNavigationSkill, addStarterBonus } from '../../srv/lib/galactic-adventure-rules.js';

const MAX_STARDUST = 2_147_483_647;
const MAX_NAVIGATION_SKILL = 100;
const STARDUST_BONUS = 80;
const NAVIGATION_BONUS = 5;

describe('isValidStardust', () => {

    it('Accept valid stardust values', () => {
        const values = [0, 1, 100, MAX_STARDUST];

        for (const value of values) {
            assert.equal(isValidStardust(value), true);
        }
    });

    it('Reject invalid stardust values', () => {
        const values = [
            -1,
            1.5,
            MAX_STARDUST + 1,
            '100',
            null,
            undefined,
            NaN,
            Infinity,
            true
        ];

        for (const value of values) {
            assert.equal(isValidStardust(value), false);
        }
    });
});

describe('isValidNavigationSkill', () => {

    it('Accept valid navigation skill values', () => {
        const values = [0, 1, 50, MAX_NAVIGATION_SKILL];

        for (const value of values) {
            assert.equal(isValidNavigationSkill(value), true);
        }
    });

    it('Reject invalid navigation skill values', () => {
        const values = [
            -1,
            1.5,
            MAX_NAVIGATION_SKILL + 1,
            '50',
            null,
            undefined,
            NaN,
            Infinity,
            true
        ];

        for (const value of values) {
            assert.equal(isValidNavigationSkill(value), false);
        }
    });
});

describe('addStarterBonus', () => {

    it('Add starter bonuses to existing values', () => {
        const spacefarer = {
            stardustCollection: 150,
            wormholeNavigationSkill: 30
        };

        assert.deepEqual(addStarterBonus(spacefarer), {
            stardustCollection: 150 + STARDUST_BONUS,
            wormholeNavigationSkill: 30 + NAVIGATION_BONUS
        });
    });

    it('Handle missing attribute values', () => {
        assert.deepEqual(addStarterBonus({}), {
            stardustCollection: STARDUST_BONUS,
            wormholeNavigationSkill: NAVIGATION_BONUS
        });
    });

    it('Handle zero attribute values', () => {
        const spacefarer = {
            stardustCollection: 0,
            wormholeNavigationSkill: 0
        };

        assert.deepEqual(addStarterBonus(spacefarer), {
            stardustCollection: STARDUST_BONUS,
            wormholeNavigationSkill: NAVIGATION_BONUS
        });
    });

    it('Handle null attribute values', () => {
        const spacefarer = {
            stardustCollection: null,
            wormholeNavigationSkill: null
        };

        assert.deepEqual(addStarterBonus(spacefarer), {
            stardustCollection: STARDUST_BONUS,
            wormholeNavigationSkill: NAVIGATION_BONUS
        });
    });

    it('Cap attribute values at their maximum', () => {
        const spacefarer = {
            stardustCollection: MAX_STARDUST - 1,
            wormholeNavigationSkill: MAX_NAVIGATION_SKILL - 1
        };

        assert.deepEqual(addStarterBonus(spacefarer), {
            stardustCollection: MAX_STARDUST,
            wormholeNavigationSkill: MAX_NAVIGATION_SKILL
        });
    });

    it('Not exceed already maximum attribute values', () => {
        const spacefarer = {
            stardustCollection: MAX_STARDUST,
            wormholeNavigationSkill: MAX_NAVIGATION_SKILL
        };

        assert.deepEqual(addStarterBonus(spacefarer), {
            stardustCollection: MAX_STARDUST,
            wormholeNavigationSkill: MAX_NAVIGATION_SKILL
        });
    });

    it('Not mutate the original spacefarer', () => {
        const spacefarer = {
            stardustCollection: 150,
            wormholeNavigationSkill: 30
        };

        addStarterBonus(spacefarer);

        assert.deepEqual(spacefarer, {
            stardustCollection: 150,
            wormholeNavigationSkill: 30
        });
    });
});