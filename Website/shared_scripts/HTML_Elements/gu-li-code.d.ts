import * as jsuf from "#jsuf";

/**
 * This class creates a <li> element with an embedded <code> element for the code content.
 */
declare class GULiCode extends HTMLElement {
    connectedCallback(): void;
}

declare global {
    interface HTMLElementTagNameMap {
        [jsuf.GU_ELEMENTS.GU_LI_CODE]: GULiCode
    }
}


export { GULiCode };