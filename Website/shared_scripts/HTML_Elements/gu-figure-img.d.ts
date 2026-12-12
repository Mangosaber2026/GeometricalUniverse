import * as jsuf from "#jsuf";
import { GUFigCaption } from "./gu-fig-caption.js";

/**
 * This class creates a {@linkcode GUFigCaption | <gu-fig-caption>} element for the structure and 
 * an embedded <img> element for the content of the figure. 
 */
declare class GUFigureImg extends HTMLElement {
    connectedCallback(): void;
}

declare global {
    interface HTMLElementTagNameMap {
        [jsuf.GU_ELEMENTS.GU_FIGURE_IMG]: GUFigureImg
    }
}


export { GUFigureImg }