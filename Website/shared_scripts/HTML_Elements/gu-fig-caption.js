// @ts-check

import * as jsuf from "#jsuf";

class GUFigCaption extends HTMLElement {

    connectedCallback() {

        const figure = jsuf.createFigure();
        const figCaption = jsuf.createFigCaption();

        jsuf.transferStringAttribute(
            this,
            jsuf.HTML_ATTRIBUTES.ID,
            figure,
            jsuf.HTML_ATTRIBUTES.ID
        );

        jsuf.transferStringAttribute(
            this,
            jsuf.HTML_ATTRIBUTES.CLASS,
            figure,
            jsuf.HTML_ATTRIBUTES.CLASS
        );

        if (
            jsuf.transferStringAttributeToTextContent(
                this,
                jsuf.GU_ATTRIBUTES.CAPTION,
                figCaption,
            )
        ) {
            figure.appendChild(figCaption);
        }

        while (this.firstChild) {
            figure.appendChild(this.firstChild);
        }

        this.replaceWith(figure);
    }
}

export { GUFigCaption };