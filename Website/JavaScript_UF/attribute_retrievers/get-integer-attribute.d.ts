/**
 * This function retrieves an integer value from the supplied element and attribute name.
 * 
 * @param element - Any object of type 'Element'.
 * @param attributeName - The name of the attribute whose value is to be retrieved.
 * @returns Integer if available, throws TypeError if conditions are not met.
 */
export function getIntegerAttribute(element: Element, attributeName: string): number;