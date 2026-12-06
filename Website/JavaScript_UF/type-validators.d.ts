/**
 * This function checks whether a value is a string or not.
 * 
 * @param value - The value to be validated.
 * @returns Whether the supplied value is a string.
 * 
 * @example
 * isString("Hello World!") // true
 * isString(123)            // false
 */
export function isString(value: unknown): value is string;

/**
 * This function checks whether a value is an integer or not.
 * 
 * @param value - The value to be validated.
 * @returns Whether the supplied value is an integer.
 * 
 * @example
 * isInteger(123)   // true
 * isInteger("123") // false
 */
export function isInteger(value: unknown): value is number;