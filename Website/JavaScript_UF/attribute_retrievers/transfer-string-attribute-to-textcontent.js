// @ts-check

import { getStringAttribute } from "./get-string-attribute";


/**
 * @param {Element} sourceElement 
 * @param {string} sourceAttribute 
 * @param {Element} targetElement 
 * @returns {boolean}
 */
export function transferStringAttributeToTextContent(
    sourceElement,
    sourceAttribute,
    targetElement
) {
    if (!sourceElement.hasAttribute(sourceAttribute)) {
        return false;
    }

    targetElement.textContent = getStringAttribute(
        sourceElement,
        sourceAttribute
    );

    return true;
}