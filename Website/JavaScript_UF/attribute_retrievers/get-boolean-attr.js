// @ts-check

import { 
    isString,
    isElement,
    isBooleanString,
} from "../type-validators.js";

import { AttributeError } from "../custom_errors/index.js";


/**
 * @param {Element} element 
 * @param {string} attributeName 
 * @returns {boolean}
 */
export function getBooleanAttr(
    element,
    attributeName,
) {
    if (!isElement(element)) {
        throw new TypeError(
            `The supplied element must be an Element!`
        );
    }

    if (!isString(attributeName) || attributeName.length === 0) {
        throw new TypeError(
            "The supplied attribute name must be a string and non-empty!"
        );
    }

    if (!element.hasAttribute(attributeName)) {
        throw new AttributeError(
            `The attribute "${attributeName}" does not exist on <${element.localName}>!`
        );
    }

    const value = element.getAttribute(attributeName);

    if (!isBooleanString(value)) {
        throw new TypeError(
            `The supplied value for the attribute ${attributeName} must be a boolean value!`
        );
    }

    return value === "true";
}