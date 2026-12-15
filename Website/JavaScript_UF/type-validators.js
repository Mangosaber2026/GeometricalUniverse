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
 * @returns {value is number}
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
 * @returns {value is number}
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


/**
 * @param {unknown} value 
 * @param {string} [name="value"]
 * @returns {void}
 */
export function validateString(value, name = "value") {
    if (!isString(name)) {
        throw new TypeError(
            "Supplied name must be a string!"
        );
    }

    if (!isString(value)) {
        throw new TypeError(
            `Supplied ${name} must be a string!`
        );
    }
}


/**
 * @param {unknown} value 
 * @param {string} [name="value"]
 * @returns {void}
 */
export function validateNonNegativeNum(value, name = "value") {
    validateString(name, "name");

    if (!isNonNegativeNum(value)) {
        throw new TypeError(
            `Supplied ${name} must be a non negative number!`
        );
    }
}


/**
 * @param {unknown} value 
 * @param {string} [name="value"]
 * @returns {void}
 */
export function validatePositiveNum(value, name = "value") {
    validateString(name, "name");

    if (!(isNonNegativeNum(value) && value > 0)) {
        throw new TypeError(
            `Supplied ${name} must be a positive number!`
        );
    }
}


/**
 * @param {unknown} value 
 * @param {string} [name="value"]
 * @returns {void}
 */
export function validateInteger(value, name = "value") {
    validateString(name, "name");

    if (!isInteger(value)) {
        throw new TypeError(
            `Supplied ${name} must be an integer!`
        );
    }
}


/**
 * @param {unknown} value 
 * @param {string} [name="value"]
 * @returns {void}
 */
export function validateNonNegativeInteger(value, name = "value") {
    validateString(name, "name");

    if (!(isNonNegativeNum(value) && isInteger(value))) {
        throw new TypeError(
            `Supplied ${name} must be a non negative integer!`
        );
    }
}


/**
 * @param {unknown} value 
 * @param {string} [name="value"]
 * @returns {void}
 */
export function validatePositiveInteger(value, name = "value") {
    validateString(name, "name");

    if (!(isInteger(value) && value > 0)) {
        throw new TypeError(
            `Supplied ${name} must be a positive integer!`
        );
    }
}


/**
 * @param {unknown} value 
 * @param {string} [name="value"]
 * @returns {void}
 */
export function validateFiniteNum(value, name = "value") {
    validateString(name, "name");

    if (!Number.isFinite(value)) {
        throw new TypeError(
            `Supplied ${name} must be a finite number!`
        );
    }
}


/**
 * @param {unknown} value 
 * @param {string} [name="value"]
 * @returns {void}
 */
export function validateBoolean(value, name = "value") {
    validateString(name, "value");

    if (!isBoolean(value)) {
        throw new TypeError(
            `Supplied ${name} must be a boolean value!`
        );
    }
}