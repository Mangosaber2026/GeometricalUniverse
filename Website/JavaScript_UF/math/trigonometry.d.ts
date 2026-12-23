/**
 * This function calculates the radians value of a degrees value.
 * 
 * @param degrees - The degrees value.
 */
export function radians(degrees: number): number;


/**
 * This function calcualtes the degrees value of a radians value.
 * 
 * @param radians - The radians value.
 */
export function degrees(radians: number): number;


/**
 * This function ensures the value is within the interval [-1, 1] since that is the range of the 
 * arc trigonometric functions: arcsin, arccos, arctan.
 * 
 * @param value
 */
export function arcTrigMaxMin(value: number): number;


/**
 * This function calculates the cosine value of a degrees value.
 * 
 * @param degrees - The degrees value.
 */
export function cosine(degrees: number): number;


/**
 * This function calcualtes the sine value of a degrees value.
 * 
 * @param degrees - The degrees value.
 */
export function sine(degrees: number): number;