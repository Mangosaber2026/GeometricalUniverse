import * as jsuf from "#jsuf";

/**
 * This class creates a <figure> element for the documentation structure and a <figcaption> element
 * for the caption of the figure.
 */
declare class GUFigCaption extends HTMLElement {
    connectedCallback(): void;
}

declare global {
    interface HTMLElementTagNameMap {
        [jsuf.GU_ELEMENTS.GU_FIG_CAPTION]: GUFigCaption
    }
}


export { GUFigCaption };