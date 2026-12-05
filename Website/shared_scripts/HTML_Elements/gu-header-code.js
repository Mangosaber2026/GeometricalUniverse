// @ts-check

import * as jsuf from "#jsuf";

class GUHeaderCode extends HTMLElement {

    connectedCallback() {

        const header = jsuf.createHeader();

        jsuf.transferStringAttribute(
            this,
            jsuf.GU_ATTRIBUTES.HEADER_ID,
            header,
            jsuf.HTML_ATTRIBUTES.ID
        );

        jsuf.transferStringAttribute(
            this,
            jsuf.GU_ATTRIBUTES.HEADER_CLASS,
            header,
            jsuf.HTML_ATTRIBUTES.CLASS
        );

        if (this.hasAttribute(jsuf.GU_ATTRIBUTES.HEADING_LEVEL)) {
            const headingLevel = jsuf.getIntegerAttribute(
                this,
                jsuf.GU_ATTRIBUTES.HEADING_LEVEL
            );

            const heading = jsuf.createHeading(headingLevel);
            const code = jsuf.createCode();

            if (
                jsuf.transferStringAttributeToTextContent(
                    this,
                    jsuf.GU_ATTRIBUTES.HEADER_TITLE,
                    code
                )
            ) {
                heading.appendChild(code);
                header.appendChild(heading);
            }

        } else {
            if (this.hasAttribute(jsuf.GU_ATTRIBUTES.HEADER_TITLE)) {

                const paragraph = jsuf.createParagraph();
                const code = jsuf.createCode();

                jsuf.transferStringAttributeToTextContent(
                    this,
                    jsuf.GU_ATTRIBUTES.HEADER_TITLE,
                    code
                )

                paragraph.appendChild(code);
                header.appendChild(paragraph);
            }
        }

        const headings = this.querySelectorAll(
            `:scope > [${jsuf.HTML_ATTRIBUTES.DATA_SECTION}="${jsuf.GU_ATTRIBUTES.HEADING}"]`
        )

        headings.forEach(heading => {
            header.appendChild(heading);
        })

        if (this.hasAttribute(jsuf.GU_ATTRIBUTES.CONTENT)) {
            const paragraph = jsuf.createParagraph();

            jsuf.transferStringAttributeToTextContent(
                this,
                jsuf.GU_ATTRIBUTES.CONTENT,
                paragraph
            )

            header.appendChild(paragraph);
        }

        const contents = this.querySelectorAll(
            `:scope > [${jsuf.HTML_ATTRIBUTES.DATA_SECTION}="${jsuf.GU_ATTRIBUTES.CONTENT}"]`
        )

        contents.forEach(content => {
            header.appendChild(content);
        })

        while (this.firstChild) {
            header.appendChild(this.firstChild);
        }

        this.replaceWith(header);
    }
}

export { GUHeaderCode };