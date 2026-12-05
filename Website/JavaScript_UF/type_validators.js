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