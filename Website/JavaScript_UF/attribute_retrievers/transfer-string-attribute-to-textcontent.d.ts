/**
 * This function transfers the string attribute from one element to the other's textContent attribute.
 * 
 * Does nothing when the source attribute does not exist.
 * 
 * @param sourceElement - The element from which the desired attribute is to be retrieved.
 * @param sourceAttribute - The attribute name from which the desired attribute value is to be retrieved.
 * @param targetElement - The element to which the retrieved attribute should be transfered to.
 */
export function transferStringAttributeToTextContent(
    sourceElement: Element,
    sourceAttribute: string,
    targetElement: Element
): boolean;