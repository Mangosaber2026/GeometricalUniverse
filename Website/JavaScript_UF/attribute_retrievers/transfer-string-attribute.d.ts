/**
 * This funciton transfers a string attribute from one element to another.
 *
 * Does nothing when the source attribute does not exist.
 *
 * @param sourceElement - The element from which the desired attribute is to be retrieved.
 * @param sourceAttribute - The attribute name from which the desired attribute value is to be retrieved.
 * @param targetElement - The element to which the retrieved attribute should be transfered to.
 * @param targetAttribute - The attribute which should receive the retrieved attribute value.
 * @returns
 */
export function transferStringAttribute(
    sourceElement: Element,
    sourceAttribute: string,
    targetElement: Element,
    targetAttribute: string
): boolean;