// @ts-check

import { isString } from "../type_validators.js";

/**
 * @param {Element} element 
 * @param {string} attributeName 
 * @returns {string}
 */
export function getStringAttribute(element, attributeName) {

    const value = element.getAttribute(attributeName);

    if (isString(value)) {
        if (value.trim().length === 0) {
            console.warn("The supplied attribute value is empty!");
        }

        return value;
    }

    throw new TypeError(
        `Required attribute ${attributeName} is missing!`
    );
}