// @ts-check

import * as jsuf from "#jsuf";

class GUDetailsSummary extends HTMLElement {

    connectedCallback() {

        const details = jsuf.createDetails();
        const summary = jsuf.createSummary();

        jsuf.transferStringAttribute(
            this,
            jsuf.GU_ATTRS.DETAILS_ID,
            details,
            jsuf.HTML_ATTRS.ID
        );

        jsuf.transferStringAttribute(
            this,
            jsuf.GU_ATTRS.DETAILS_CLASS,
            details,
            jsuf.HTML_ATTRS.CLASS
        );

        jsuf.transferStringAttributeToTextContent(
            this,
            jsuf.GU_ATTRS.SUMMARY,
            summary
        );

        details.open = this.hasAttribute(jsuf.HTML_ATTRS.OPEN);

        details.appendChild(summary);

        while (this.firstChild) {
            details.appendChild(this.firstChild);
        }

        this.replaceWith(details);
    }
}

export { GUDetailsSummary };