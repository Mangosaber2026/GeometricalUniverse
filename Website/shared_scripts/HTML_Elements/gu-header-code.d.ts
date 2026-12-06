import * as jsuf from "#jsuf";

/**
 * This class creates a <header> element with a <code> element embedded in a heading element for the title 
 * of the header and a <p> element for the content of the header.
 */
declare class GUHeaderCode extends HTMLElement {
    connectedCallback(): void;
}

declare global {
    interface HTMLElementTagNameMap {
        [jsuf.GU_ELEMENTS.GU_HEADER_CODE]: GUHeaderCode
    }
}


export { GUHeaderCode };