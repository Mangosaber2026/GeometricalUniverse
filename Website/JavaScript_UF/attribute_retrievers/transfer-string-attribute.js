// @ts-check

import { getStringAttribute } from "./get-string-attribute.js";

/**
 * @param {Element} sourceElement
 * @param {string} sourceAttribute
 * @param {Element} targetElement
 * @param {string} targetAttribute
 * @returns {boolean}
 */
export function transferStringAttribute(
    sourceElement,
    sourceAttribute,
    targetElement,
    targetAttribute
) {

    if (!sourceElement.hasAttribute(sourceAttribute)) {
        return false;
    }

    targetElement.setAttribute(
        targetAttribute,
        getStringAttribute(sourceElement, sourceAttribute)
    );

    return true;
}