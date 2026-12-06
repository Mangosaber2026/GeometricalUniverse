// @ts-check

import * as jsuf from "#jsuf";

class GUHeader extends HTMLElement {

    connectedCallback() {

        const header = jsuf.createHeader();

        jsuf.transferStringAttribute(
            this,
            jsuf.GU_ATTRS.HEADER_ID,
            header,
            jsuf.HTML_ATTRS.ID
        );

        jsuf.transferStringAttribute(
            this,
            jsuf.GU_ATTRS.HEADER_CLASS,
            header,
            jsuf.HTML_ATTRS.CLASS
        );
        
        if (this.hasAttribute(jsuf.GU_ATTRS.HEADING_LEVEL)) {
            const headingLevel = jsuf.getIntegerAttribute(
                this, 
                jsuf.GU_ATTRS.HEADING_LEVEL
            );

            const heading = jsuf.createHeading(headingLevel);

            if (
                jsuf.transferStringAttributeToTextContent(
                    this,
                    jsuf.GU_ATTRS.HEADER_TITLE,
                    heading
                )
            ) {
                header.appendChild(heading);
            }
        }

        const headings = this.querySelectorAll(
            `:scope > [${jsuf.HTML_ATTRS.DATA_SECTION}="${jsuf.GU_ATTRS.HEADING}"]`
        );

        headings.forEach(heading => {
            header.appendChild(heading);
        });

        if (this.hasAttribute(jsuf.GU_ATTRS.CONTENT)) {
            const contentParagraph = jsuf.createParagraph();

            if (
                jsuf.transferStringAttributeToTextContent(
                    this,
                    jsuf.GU_ATTRS.CONTENT,
                    contentParagraph
                )
            ) {
                header.appendChild(contentParagraph);
            }
        }

        const contents = this.querySelectorAll(
            `:scope > [${jsuf.HTML_ATTRS.DATA_SECTION}="${jsuf.GU_ATTRS.CONTENT}"]`
        );

        contents.forEach(content => {
            header.appendChild(content);
        });

        while (this.firstChild) {
            header.appendChild(this.firstChild);
        }

        this.replaceWith(header);
    }
}

export { GUHeader };