// @ts-check

import {isInteger} from "./type_validators.js";

/**
 * @param {unknown} value
 * @returns {boolean}
 */
export function isHeadingLevel(value) {
    if (!isInteger(value) || value < 1 || value > 6) {
        console.error("The supplied heading level is invalid!");
        return false;
    } else {
        return true;
    }
}