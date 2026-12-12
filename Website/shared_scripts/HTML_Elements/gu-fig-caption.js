// @ts-check

import * as jsuf from "#jsuf";

class GUFigCaption extends HTMLElement {

    connectedCallback() {

        const figure = jsuf.createFigure();

        const figCaptionExists = this.hasAttribute(jsuf.GU_ATTRS.CAPTION);
        const figCaption = figCaptionExists ? jsuf.createFigCaption() : null;

        jsuf.transferStringAttr(
            this,
            jsuf.HTML_ATTRS.ID,
            figure,
            jsuf.HTML_ATTRS.ID
        );

        jsuf.transferStringAttr(
            this,
            jsuf.HTML_ATTRS.CLASS,
            figure,
            jsuf.HTML_ATTRS.CLASS
        );

        if (figCaption) {
            jsuf.transferStringAttrToTextContent(
                this,
                jsuf.GU_ATTRS.CAPTION,
                figCaption,
            )

            figure.appendChild(figCaption);
        }

        const figCaptions = this.querySelectorAll(
            `:scope > [${jsuf.HTML_ATTRS.DATA_SECTION}="${jsuf.GU_ATTRS.CAPTION}"]`
        );

        figCaptions.forEach(captionElement => {
            figure.appendChild(captionElement);
        });

        while (this.firstChild) {
            figure.appendChild(this.firstChild);
        }

        this.replaceWith(figure);
    }
}

export { GUFigCaption };