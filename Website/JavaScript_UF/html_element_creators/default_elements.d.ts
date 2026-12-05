/**
 * This function creates an HTML paragraph element. If content is supplied, it is added to the paragraph.
 * 
 * @param content - Optional paragraph content.
 */
export function createParagraph(content: unknown = ""): HTMLParagraphElement;


/**
 * This function creates an HTML header element and returns it.
 */
export function createHeader(): HTMLElement;


/**
 * This function creates an HTML footer element and returns it.
 */
export function createFooter(): HTMLElement;


/**
 * This function creates an HTML article element and returns it.
 */
export function createArticle(): HTMLElement;


/**
 * This function creates an HTML code element and returns it.
 * 
 * If content is supplied, it is added to the element.
 * 
 * @param content - Optional code element content.
 */
export function createCode(content: unknown = ""): HTMLElement;


/**
 * This function creates an HTML unordered list element and returns it.
 */
export function createUnorderedList(): HTMLUListElement;


/**
 * This function creates an HTML ordered list element and returns it.
 */
export function createOrderedList(): HTMLOListElement;


/**
 * This function creates an HTML list item element and returns it.
 */
export function createListItem(): HTMLLIElement;


/**
 * This function creates an HTML anchor element and returns it.
 * 
 * If optional link and content are supplied, they are added to the element.
 * 
 * @param link - Optional anchor link.
 * @param content - Optional anchor content.
 */
export function createAnchor(link: unknown = "", content: unknown = ""): HTMLAnchorElement;


/**
 * This function creates an HTML figure element and returns it.
 */
export function createFigure(): HTMLElement;


/**
 * This function creates an HTML figcontent element and returns it.
 * 
 * If optional content is supplied, it is added to the element.
 * 
 * @param content - Optional figcaption content.
 */
export function createFigCaption(content: unknown = ""): HTMLElement;


/**
 * This function creates an HTML details element and returns it.
 */
export function createDetails(): HTMLDetailsElement;


/**
 * This function creates an HTML summary element and returns it.
 * 
 * If optional content is supplied, it is added to the element.
 * 
 * @param content - Optional summary content.
 */
export function createSummary(content: unknown = ""): HTMLElement;


/**
 * This function creates an HTML div element and returns it.
 */
export function createDiv(): HTMLDivElement;


/**
 * This function creates an HTML heading element with the supplied heading number.
 * 
 * If optional content is supplied, it is added to the element.
 * 
 * @param {number} headingNum - The number indicating the heading level.
 * @param content - Optional heading content.
 */
export function createHeading(headingNum: number, content: unknown = ""): HTMLHeadingElement;