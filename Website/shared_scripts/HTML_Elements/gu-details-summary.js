// @ts-check

import * as jsuf from "#jsuf";

class GUDetailsSummary extends HTMLElement {

    connectedCallback() {

        const details = jsuf.createDetails();
        const summary = jsuf.createSummary();

        jsuf.transferStringAttribute(
            this,
            jsuf.GU_ATTRIBUTES.DETAILS_ID,
            details,
            jsuf.HTML_ATTRIBUTES.ID
        );

        jsuf.transferStringAttribute(
            this,
            jsuf.GU_ATTRIBUTES.DETAILS_CLASS,
            details,
            jsuf.HTML_ATTRIBUTES.CLASS
        );

        jsuf.transferStringAttributeToTextContent(
            this,
            jsuf.GU_ATTRIBUTES.SUMMARY,
            summary
        );

        details.open = this.hasAttribute(jsuf.HTML_ATTRIBUTES.OPEN);

        details.appendChild(summary);

        while (this.firstChild) {
            details.appendChild(this.firstChild);
        }

        this.replaceWith(details);
    }
}

export { GUDetailsSummary };