const MAX_NAVIGATION_SKILL = 100;
const MAX_STARDUST = 2_147_483_647;

const STARDUST_BONUS = 80;
const NAVIGATION_BONUS = 5;

function isIntegerInRange(value, max) {
    return Number.isInteger(value) && value >= 0 && value <= max;
}

export function isValidStardust(value) {
    return isIntegerInRange(value, MAX_STARDUST);
}

export function isValidNavigationSkill(value) {
    return isIntegerInRange(value, MAX_NAVIGATION_SKILL);
}

/**
 * Adds a starter package to a newly created spacefarer.
 * @param {Object} spacefarer -  The spacefarer receiving the bonuses.
 * @returns {Object} The updated attribute values.
 */
export function addStarterBonus(spacefarer) {
    return {
        stardustCollection: Math.min(
            (spacefarer.stardustCollection ?? 0) + STARDUST_BONUS,
            MAX_STARDUST
        ),
        wormholeNavigationSkill: Math.min(
            (spacefarer.wormholeNavigationSkill ?? 0) + NAVIGATION_BONUS,
            MAX_NAVIGATION_SKILL
        )
    };
}