/**
 * This custom error is designed for errors associated with attributes.
 * 
 * @example
 * if (!some_element.hasAttribute("some attribute name")) {
 *      throw new AttributeError(
 *          `The requested attribute does not exist on element ${some_element}!`
 *      )
 * }
 */
export class AttributeError extends Error {
    constructor(message: unknown);
}