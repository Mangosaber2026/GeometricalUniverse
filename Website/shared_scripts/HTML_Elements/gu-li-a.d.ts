import * as jsuf from "#jsuf";

/**
 * This class creates a <li> element with an embedded <a> element for the link and its title.
 */
declare class GULiA extends HTMLElement {
    connectedCallback(): void;
}

declare global {
    interface HTMLElementTagNameMap {
        [jsuf.GU_ELEMENTS.GU_LI_A]: GULiA
    }
}


export { GULiA };