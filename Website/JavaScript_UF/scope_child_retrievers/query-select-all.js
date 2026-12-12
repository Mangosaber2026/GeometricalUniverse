// @ts-check

import { 
    isString,
    isParentNode
} from "../type-validators.js";

/**
 * 
 * @param {ParentNode} parent 
 * @param {string} attribute 
 * @param {string} value 
 * @returns {NodeListOf<Element>}
 */
export function querySelectAll(parent, attribute, value) {
    if (!isParentNode(parent)) {
        throw new TypeError(
            "Supplied parent must implement ParentNode!"
        );
    }

    if (!isString(attribute)) {
        throw new TypeError(
            "Supplied attribute must be a string!"
        );
    }

    if (!isString(value)) {
        throw new TypeError(
            "Supplied value must be a string!"
        );
    }

    return parent.querySelectorAll(
        `:scope > [${attribute}="${value}"]`
    );
}