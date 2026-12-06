import * as jsuf from "#jsuf";

/**
 * This class creates a <details> element for the documentation structure and a 
 * <summary> element for the title of the documentation.
 */
declare class GUDetailsSummary extends HTMLElement {
    connectedCallback(): void;
}

declare global {
    interface HTMLElementTagNameMap {
        [jsuf.GU_ELEMENTS.GU_DETAILS_SUMMARY]: GUDetailsSummary
    }
}


export { GUDetailsSummary };