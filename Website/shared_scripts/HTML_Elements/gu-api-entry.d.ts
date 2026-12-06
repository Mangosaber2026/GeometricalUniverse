import { GULiArticle } from "./gu-li-article";
import { GUHeaderCode } from "./gu-header-code";
import * as jsuf from "#jsuf";

/**
 * This class creates a {@linkcode GULiArticle | <gu-li-article>} element for the documentation
 * structure and also a {@linkcode GUHeaderCode | <gu-header-code>} element for the title of the 
 * entry. 
 */
declare class GUAPIEntry extends HTMLElement {
    connectedCallback(): void;
}

declare global {
    interface HTMLElementTagNameMap {
        [jsuf.GU_ELEMENTS.GU_API_ENTRY]: GUAPIEntry
    }
}


export { GUAPIEntry };