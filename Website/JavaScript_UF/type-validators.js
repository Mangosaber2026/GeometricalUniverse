// @ts-check

/**
 * @param {unknown} value
 * @returns {value is string}
 */
export function isString(value) {
    return typeof value === "string";
}


/**
 * @param {unknown} value
 * @returns {boolean}
 */
export function isInteger(value) {
    return Number.isInteger(value);
}


/**
 * @param {unknown} value 
 * @returns {value is number}
 */
export function isNumber(value) {
    return typeof value === "number";
}


/**
 * @param {unknown} value 
 * @returns {boolean}
 */
export function isNonNegativeNum(value) {
    return (
        isNumber(value) &&
        Number.isFinite(value) && 
        value >= 0.0
    );
}


/**
 * @param {unknown} value 
 * @returns {value is boolean}
 */
export function isBoolean(value) {
    return typeof value === "boolean";
}


/**
 * @param {unknown} value 
 * @returns {value is "true" | "false"}
 */
export function isBooleanString(value) {
    if (value !== "true" && value !== "false") {
        return false
    }

    return true
}


/**
 * @param {unknown} value 
 * @returns {boolean}
 */
export function isElement(value) {
    return typeof Element !== "undefined" && value instanceof Element;
}


/**
 * @param {unknown} parent 
 * @returns {parent is ParentNode}
 */
export function isParentNode(parent) {
    return (
        parent instanceof Element ||
        parent instanceof Document ||
        parent instanceof DocumentFragment
    );
}