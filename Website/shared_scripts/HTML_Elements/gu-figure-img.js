// @ts-check

import * as jsuf from "#jsuf";

class GUFigureImg extends HTMLElement {
    connectedCallback() {
        
        const guFigure = jsuf.createGUFigCaption();

        const imageExists = this.hasAttribute(jsuf.HTML_ATTRS.SRC);
        const image = imageExists
            ? jsuf.createImage()
            : null;

        jsuf.transferStringAttr(
            this,
            jsuf.HTML_ATTRS.ID,
            guFigure,
            jsuf.HTML_ATTRS.ID
        );

        jsuf.transferStringAttr(
            this,
            jsuf.HTML_ATTRS.CLASS,
            guFigure,
            jsuf.HTML_ATTRS.CLASS
        );

        jsuf.transferStringAttr(
            this,
            jsuf.GU_ATTRS.CAPTION,
            guFigure,
            jsuf.GU_ATTRS.CAPTION
        );

        if (image) {
            jsuf.transferStringAttr(
                this,
                jsuf.HTML_ATTRS.SRC,
                image,
                jsuf.HTML_ATTRS.SRC
            );

            jsuf.transferStringAttr(
                this,
                jsuf.HTML_ATTRS.ALT,
                image,
                jsuf.HTML_ATTRS.ALT
            );

            guFigure.appendChild(image);
        }

        const images = jsuf.querySelectAll(
            this,
            jsuf.HTML_ATTRS.DATA_SECTION,
            jsuf.GU_ATTRS.IMAGE
        );

        images.forEach(imageElement => {
            guFigure.appendChild(imageElement);
        });

        while (this.firstChild) {
            guFigure.appendChild(this.firstChild);
        }

        this.replaceWith(guFigure);
    }
}

export { GUFigureImg }