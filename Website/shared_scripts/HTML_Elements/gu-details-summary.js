// @ts-check

import * as jsuf from "#jsuf";

class GUDetailsSummary extends HTMLElement {

    connectedCallback() {

        const details = jsuf.createDetails();

        const summaryExists = this.hasAttribute(jsuf.GU_ATTRS.SUMMARY);
        const summary = summaryExists ? jsuf.createSummary() : null;

        const contentExists = this.hasAttribute(jsuf.GU_ATTRS.CONTENT);
        const contentParagraph = contentExists ? jsuf.createParagraph() : null;

        jsuf.transferStringAttr(
            this,
            jsuf.GU_ATTRS.DETAILS_ID,
            details,
            jsuf.HTML_ATTRS.ID
        );

        jsuf.transferStringAttr(
            this,
            jsuf.GU_ATTRS.DETAILS_CLASS,
            details,
            jsuf.HTML_ATTRS.CLASS
        );

        if (summary) {
            jsuf.transferStringAttrToTextContent(
                this,
                jsuf.GU_ATTRS.SUMMARY,
                summary
            );
            
            details.appendChild(summary);
        }

        const summaries = jsuf.querySelectAll(
            this,
            jsuf.HTML_ATTRS.DATA_SECTION,
            jsuf.GU_ATTRS.SUMMARY
        );

        summaries.forEach(summaryElement => {
            details.appendChild(summaryElement);
        });

        if (contentParagraph) {
            jsuf.transferStringAttrToTextContent(
                this,
                jsuf.GU_ATTRS.CONTENT,
                contentParagraph
            );

            details.appendChild(contentParagraph);
        }

        const contents = jsuf.querySelectAll(
            this,
            jsuf.HTML_ATTRS.DATA_SECTION,
            jsuf.GU_ATTRS.CONTENT
        );

        contents.forEach(content => {
            details.appendChild(content);
        });

        details.open = this.hasAttribute(jsuf.HTML_ATTRS.OPEN);

        while (this.firstChild) {
            details.appendChild(this.firstChild);
        }

        this.replaceWith(details);
    }
}

export { GUDetailsSummary };