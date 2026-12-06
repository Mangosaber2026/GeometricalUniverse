import * as jsuf from "#jsuf";

/**
 * This class creates a <header> element with a heading element as the title and a <p> element as 
 * the content of the header.
 */
declare class GUHeader extends HTMLElement {
    connectedCallback(): void;
}

declare global {
    interface HTMLElementTagNameMap {
        [jsuf.GU_ELEMENTS.GU_HEADER]: GUHeader
    }
}


export { GUHeader };