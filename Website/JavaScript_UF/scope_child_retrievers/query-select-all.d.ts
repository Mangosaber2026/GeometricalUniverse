/**
 * This function retrieves all direct child elements with a specific attribute tied with a value.
 * 
 * @param parent - The ParentNode interface that should be searched.
 * @param attribute - The attribute to be searched for.
 * @param value - The value that the attribute should contain.
 */
export function querySelectAll(
    parent: ParentNode, 
    attribute: string, 
    value: string
): NodeListOf<Element>;