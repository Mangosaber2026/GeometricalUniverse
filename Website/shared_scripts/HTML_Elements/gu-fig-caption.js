// @ts-check

import * as jsuf from "#jsuf";

class GUFigCaption extends HTMLElement {

    connectedCallback() {

        const figure = jsuf.createFigure();
        const figCaption = jsuf.createFigCaption();

        jsuf.transferStringAttribute(
            this,
            jsuf.HTML_ATTRS.ID,
            figure,
            jsuf.HTML_ATTRS.ID
        );

        jsuf.transferStringAttribute(
            this,
            jsuf.HTML_ATTRS.CLASS,
            figure,
            jsuf.HTML_ATTRS.CLASS
        );

        if (
            jsuf.transferStringAttributeToTextContent(
                this,
                jsuf.GU_ATTRS.CAPTION,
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