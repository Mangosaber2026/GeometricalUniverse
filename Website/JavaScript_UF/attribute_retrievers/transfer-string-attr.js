// @ts-check

import { getStringAttr } from "./get-string-attr.js";

/**
 * @param {Element} sourceElement
 * @param {string} sourceAttribute
 * @param {Element} targetElement
 * @param {string} targetAttribute
 * @returns {boolean}
 */
export function transferStringAttr(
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
        getStringAttr(sourceElement, sourceAttribute)
    );

    return true;
}