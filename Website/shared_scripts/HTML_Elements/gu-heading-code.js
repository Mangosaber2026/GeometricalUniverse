// @ts-check

import * as jsuf from "#jsuf";

class GUHeadingCode extends HTMLElement {

    connectedCallback() {

        const levelExists = this.hasAttribute(jsuf.GU_ATTRS.LEVEL);
        const level = levelExists
            ? jsuf.getIntegerAttr(this, jsuf.GU_ATTRS.LEVEL)
            : null;

        const heading = level
            ? jsuf.createHeading(level)
            : null;

        const code = jsuf.createCode();

        if (heading) {
            jsuf.transferStringAttr(
                this,
                jsuf.GU_ATTRS.HEADING_ID,
                heading,
                jsuf.HTML_ATTRS.ID
            );

            jsuf.transferStringAttr(
                this,
                jsuf.GU_ATTRS.HEADING_CLASS,
                heading,
                jsuf.HTML_ATTRS.CLASS
            );
        }

        jsuf.transferStringAttrToTextContent(
            this,
            jsuf.GU_ATTRS.CONTENT,
            code
        );

        const contents = this.querySelectorAll(
            `:scope > [${jsuf.HTML_ATTRS.DATA_SECTION}="${jsuf.GU_ATTRS.CONTENT}"]`
        );

        contents.forEach(contentElement => {
            code.appendChild(contentElement);
        });

        const destination = heading ?? code;

        while (this.firstChild) {
            destination.appendChild(this.firstChild);
        }

        heading
            ? (heading.appendChild(code), this.replaceWith(heading))
            : this.replaceWith(code);
    }
}

export { GUHeadingCode };