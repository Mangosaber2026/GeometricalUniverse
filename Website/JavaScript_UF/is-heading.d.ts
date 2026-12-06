/**
 * This function validates the given value for the heading level of the heading HTML element.
 * 
 * @param value - The value of the heading level, expected: value is integer, 1 ≤ value ≤ 6.
 * @returns True if value is a compatible heading level, false otherwise.
 * 
 * @example
 * isHeadingLevel(3)    // true
 * isHeadingLevel(3.1) // false
 */
export function isHeadingLevel(value: unknown): boolean;