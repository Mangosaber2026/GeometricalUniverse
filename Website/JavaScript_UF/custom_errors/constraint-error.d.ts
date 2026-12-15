/**
 * This custom error is designed for errors associated with constraints.
 * 
 * @example
 * const value = 1;
 * if (!(value >= 3)) {
 *      throw new ConstraintError("The value must be a positive integer greater or equal to 3!");
 * }    // Throws ConstraintError
 */
export class ConstraintError extends Error {
    constructor(message: string);
}