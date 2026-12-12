// @ts-check

import * as jsuf from "#jsuf";

class GUHeaderCode extends HTMLElement {

    connectedCallback() {

        const header = jsuf.createHeader();

        jsuf.transferStringAttr(
            this,
            jsuf.GU_ATTRS.HEADER_ID,
            header,
            jsuf.HTML_ATTRS.ID
        );

        jsuf.transferStringAttr(
            this,
            jsuf.GU_ATTRS.HEADER_CLASS,
            header,
            jsuf.HTML_ATTRS.CLASS
        );

        if (this.hasAttribute(jsuf.GU_ATTRS.HEADING_LEVEL)) {
            const headingLevel = jsuf.getIntegerAttr(
                this,
                jsuf.GU_ATTRS.HEADING_LEVEL
            );

            const heading = jsuf.createHeading(headingLevel);
            const code = jsuf.createCode();

            const transfered = jsuf.transferStringAttrToTextContent(
                                this,
                                jsuf.GU_ATTRS.HEADER_TITLE,
                                code
                            );

            if (transfered) {
                heading.appendChild(code);
                header.appendChild(heading);
            }

        } else {
            if (this.hasAttribute(jsuf.GU_ATTRS.HEADER_TITLE)) {

                const paragraph = jsuf.createParagraph();
                const code = jsuf.createCode();

                const transferred = jsuf.transferStringAttrToTextContent(
                    this,
                    jsuf.GU_ATTRS.HEADER_TITLE,
                    code
                );

                if (transferred) {
                    paragraph.appendChild(code);
                    header.appendChild(paragraph);
                }
            }
        }

        const headings = this.querySelectorAll(
            `:scope > [${jsuf.HTML_ATTRS.DATA_SECTION}="${jsuf.GU_ATTRS.HEADING}"]`
        );

        headings.forEach(heading => {
            header.appendChild(heading);
        });

        if (this.hasAttribute(jsuf.GU_ATTRS.CONTENT)) {
            const paragraph = jsuf.createParagraph();

            const transferred = jsuf.transferStringAttrToTextContent(
                this,
                jsuf.GU_ATTRS.CONTENT,
                paragraph
            );

            if (transferred) { header.appendChild(paragraph) }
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

export { GUHeaderCode };