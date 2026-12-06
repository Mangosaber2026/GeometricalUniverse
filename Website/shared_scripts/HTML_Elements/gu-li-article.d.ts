import * as jsuf from "#jsuf";

/**
 * This class creates a <li> element with an embedded <article> element for the content.
 */
declare class GULiArticle extends HTMLElement {
    connectedCallback(): void;
}

declare global {
    interface HTMLElementTagNameMap {
        [jsuf.GU_ELEMENTS.GU_LI_ARTICLE]: GULiArticle
    }
}


export { GULiArticle };