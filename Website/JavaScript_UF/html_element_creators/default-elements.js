import { isString } from "../type-validators.js";
import { HTML_ELEMENTS } from "../element_constants/default-consts.js";
import { isHeadingLevel } from "../is-heading.js";

/**
 * @param {string} [content=""]
 * @returns {HTMLParagraphElement}
 */
export function createParagraph(content = "") {

    if (!isString(content)) {
        throw new TypeError(
            "Supplied paragraph content must be a string!"
        );
    }

    const paragraph = document.createElement(
        HTML_ELEMENTS.PARAGRAPH
    );
    paragraph.textContent = content;

    return paragraph;
}


/**
 * @returns {HTMLElement}
 */
export function createHeader() {
    return document.createElement(
        HTML_ELEMENTS.HEADER
    );
}


/**
 * @returns {HTMLElement}
 */
export function createFooter() {
    return document.createElement(
        HTML_ELEMENTS.FOOTER
    );
}


/**
 * @returns {HTMLElement}
 */
export function createArticle() {
    return document.createElement(
        HTML_ELEMENTS.ARTICLE
    );
}


/**
 * @param {string} [content=""]
 * @returns {HTMLElement}
 */
export function createCode(content = "") {
    if (!isString(content)) {
        throw new TypeError(
            "Supplied code content must be a string!"
        );
    }

    const code = document.createElement(
        HTML_ELEMENTS.CODE
    );
    code.textContent = content;

    return code;
}


/**
 * @returns {HTMLUListElement}
 */
export function createUnorderedList() {
    return document.createElement(
        HTML_ELEMENTS.UNORDERED_LIST
    );
}


/**
 * @returns {HTMLOListElement}
 */
export function createOrderedList() {
    return document.createElement(
        HTML_ELEMENTS.ORDERED_LIST
    );
}


/**
 * @returns {HTMLLIElement}
 */
export function createListItem() {
    return document.createElement(
        HTML_ELEMENTS.LIST_ITEM
    );
}


/**
 * @param {string} [link=""]
 * @param {string} [content=""]
 * @returns {HTMLAnchorElement}
 */
export function createAnchor(link = "", content = "") {
    if (!isString(link) || !isString(content)) {
        throw new TypeError(
            "Both link and anchor content must be strings!"
        );
    }

    const anchor = document.createElement(
        HTML_ELEMENTS.ANCHOR
    );
    anchor.href = link;
    anchor.textContent = content;

    return anchor;
}


/**
 * @returns {HTMLElement}
 */
export function createFigure() {
    return document.createElement(
        HTML_ELEMENTS.FIGURE
    );
}


/**
 * @param {string} [content=""]
 * @returns {HTMLElement}
 */
export function createFigCaption(content = "") {
    if (!isString(content)) {
        throw new TypeError(
            "Supplied content must be a string"
        );
    }

    const figcaption = document.createElement(
        HTML_ELEMENTS.FIGCAPTION
    );
    figcaption.textContent = content;
    
    return figcaption;
}


/**
 * @returns {HTMLDetailsElement}
 */
export function createDetails() {
    return document.createElement(
        HTML_ELEMENTS.DETAILS
    );
}


/**
 * @param {string} [content=""]
 * @returns {HTMLElement}
 */
export function createSummary(content = "") {
    if (!isString(content)) {
        throw new TypeError(
            "Supplied summary content must be a string!"
        );
    }

    const summary = document.createElement(
        HTML_ELEMENTS.SUMMARY
    );
    summary.textContent = content;

    return summary;
}


/**
 * @returns {HTMLDivElement}
 */
export function createDiv() {
    return document.createElement(
        HTML_ELEMENTS.DIV
    );
}


/**
 * @param {number} headingNum 
 * @param {string} [content=""] 
 * @returns {HTMLHeadingElement}
 */
export function createHeading(headingNum, content = "") {
    if (!isHeadingLevel(headingNum)) {
        throw new TypeError(
            "Supplied heading number must be an integer between 1 and 6, inclusive!"
        );
    }

    if (!isString(content)) {
        throw new TypeError(
            "Supplied content must be a string!"
        );
    }

    /** @type {"h1" | "h2" | "h3" | "h4" | "h5" | "h6"} */
    const heading = /** @type {*} */ document.createElement(`h${headingNum}`);
    heading.textContent = content;

    return heading;
}


/**
 * @param {string} [source=""] 
 * @param {string} [alternative=""]
 * @returns {HTMLImageElement}
 */
export function createImage(source = "", alternative = "") {
    if (!isString(source)) {
        throw new TypeError(
            "Supplied source must be a string!"
        );
    }

    if (!isString(alternative)) {
        throw new TypeError(
            "Supplied alternative text content must be a string!"
        );
    }

    const img = document.createElement("img");
    img.src = source;
    img.alt = alternative;

    return img;
}