// @ts-check

import * as jsuf from "#jsuf";

class GUHeadingCode extends HTMLElement {

    connectedCallback() {

        const level = jsuf.getIntegerAttribute(
            this,
            jsuf.GU_ATTRS.LEVEL
        );

        const heading = jsuf.createHeading(level);
        const code = jsuf.createCode();

        jsuf.transferStringAttribute(
            this,
            jsuf.GU_ATTRS.HEADING_ID,
            heading,
            jsuf.HTML_ATTRS.ID
        );

        jsuf.transferStringAttribute(
            this,
            jsuf.GU_ATTRS.HEADING_CLASS,
            heading,
            jsuf.HTML_ATTRS.CLASS
        );

        while (this.firstChild) {
            code.appendChild(this.firstChild);
        }

        heading.appendChild(code);

        this.replaceWith(heading);
    }
}

export { GUHeadingCode };