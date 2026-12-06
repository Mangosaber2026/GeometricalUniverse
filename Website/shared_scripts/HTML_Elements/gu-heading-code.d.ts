import * as jsuf from "#jsuf";

/**
 * This class creates a heading element with the content embedded in a <code> element.
 */
declare class GUHeadingCode extends HTMLElement {
    connectedCallback(): void;
}

declare global {
    interface HTMLElementTagNameMap {
        [jsuf.GU_ELEMENTS.GU_HEADING_CODE]: GUHeadingCode
    }
}


export { GUHeadingCode };