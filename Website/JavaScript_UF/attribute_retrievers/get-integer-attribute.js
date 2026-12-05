// @ts-check

import { isInteger } from "../type_validators.js";

/**
 * @param {Element} element
 * @param {string} attributeName
 * @returns {number}
 */
export function getIntegerAttribute(element, attributeName) {

    const value = element.getAttribute(attributeName);

    if (value === null) {
        throw new TypeError(
            `Required attribute "${attributeName}" is missing!`
        );
    }

    if (value.trim().length === 0) {
        throw new TypeError(
            `Attribute "${attributeName}" is empty!`
        );
    }

    const number = Number(value);

    if (isInteger(number)) {
        return number;
    }

    throw new TypeError(
        `Attribute "${attributeName}" is not an integer!`
    );
}