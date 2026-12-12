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


/**
 * This function checks whether a value is a number or not.
 * 
 * @param value - The value to be validated.
 * @returns Whether the supplied value is a number.
 * 
 * @example
 * isNumber(24)             // true
 * isNumber("twenty four")  // false
 */
export function isNumber(value: unknown): value is number;


/**
 * This function checks whether a value is a non negative number or not.
 * 
 * @param value - The value to be validated.
 * @returns Whether the supplied value is a non negative number.
 * 
 * @example
 * isNonNegativeNum(23.5)   // true
 * isNonNegativeNum(-23.5)  // false
 */
export function isNonNegativeNum(value: unknown): value is number;


/**
 * This function checks whether a value is a boolean value or not.
 * 
 * @param value - The value to be validated.
 * @returns Whether the supplied value is a boolean value.
 * 
 * @example
 * isBoolean(false)     // true
 * isBoolean("false")   // false
 */
export function isBoolean(value: unknown): value is boolean;


/**
 * This function checks whether a value is a boolean string or not.
 * 
 * @param value - The value to be validated.
 * @returns Whether the supplied value is a boolean string.
 * 
 * @example
 * isBooleanString(true)    // false
 * isBooleanString("false") // true
 */
export function isBooleanString(value: unknown): value is "true" | "false";


/**
 * This function checks whether a value is an Element element or not.
 * 
 * @param value - The value to be validated.
 * @returns Whether the supplied value is an Element element.
 * 
 * @example
 * const element = document.createElement("p");
 * isElement(element)       // true
 * isElement(`${element}`)  // false
 */
export function isElement(value: unknown): boolean;


/**
 * This function checks whether an object implements the ParentNode interface.
 *
 * @param parent - The parent object to be validated.
 * @returns Whether the supplied object implements ParentNode.
 *
 * @example
 * const example = document.createElement("div");
 * isParentNode(example); // true
 */
export function isParentNode(parent: unknown): parent is ParentNode;