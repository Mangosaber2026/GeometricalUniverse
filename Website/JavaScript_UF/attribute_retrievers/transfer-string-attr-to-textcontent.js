// @ts-check

import { getStringAttr } from "./get-string-attr.js";


/**
 * @param {Element} sourceElement 
 * @param {string} sourceAttribute 
 * @param {Element} targetElement 
 * @returns {boolean}
 */
export function transferStringAttrToTextContent(
    sourceElement,
    sourceAttribute,
    targetElement
) {
    if (!sourceElement.hasAttribute(sourceAttribute)) {
        return false;
    }

    targetElement.textContent = getStringAttr(
        sourceElement,
        sourceAttribute
    );

    return true;
}