// @ts-check

import * as jsuf from "#jsuf";

class GUHeader extends HTMLElement {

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

            const transferred = jsuf.transferStringAttrToTextContent(
                                    this,
                                    jsuf.GU_ATTRS.HEADER_TITLE,
                                    heading
                                );

            if (transferred) { header.appendChild(heading) }
        } else {
            if (this.hasAttribute(jsuf.GU_ATTRS.HEADER_TITLE)) {

                const paragraph = jsuf.createParagraph();

                const transferred = jsuf.transferStringAttrToTextContent(
                    this,
                    jsuf.GU_ATTRS.HEADER_TITLE,
                    paragraph
                );

                if (transferred) { header.appendChild(paragraph) }
            }
        }

        const headings = jsuf.querySelectAll(
            this,
            jsuf.HTML_ATTRS.DATA_SECTION,
            jsuf.GU_ATTRS.HEADING
        );

        headings.forEach(heading => {
            header.appendChild(heading);
        });

        if (this.hasAttribute(jsuf.GU_ATTRS.CONTENT)) {
            const contentParagraph = jsuf.createParagraph();

            const transferred = jsuf.transferStringAttrToTextContent(
                this,
                jsuf.GU_ATTRS.CONTENT,
                contentParagraph
            );

            if (transferred) { header.appendChild(contentParagraph) }
        }

        const contents = jsuf.querySelectAll(
            this,
            jsuf.HTML_ATTRS.DATA_SECTION,
            jsuf.GU_ATTRS.CONTENT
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