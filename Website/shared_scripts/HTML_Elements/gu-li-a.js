// @ts-check

import * as jsuf from "#jsuf";

class GULiA extends HTMLElement {

    connectedCallback() {

        const listItem = document.createElement("li");
        const link = document.createElement("a");

        if (this.hasAttribute(jsuf.HTML_ATTRIBUTES.HREF)) {
            link.href = jsuf.getStringAttribute(
                this, 
                jsuf.HTML_ATTRIBUTES.HREF
            );
        }

        if (this.hasAttribute(jsuf.HTML_ATTRIBUTES.ID)) {
            listItem.id = jsuf.getStringAttribute(
                this,
                jsuf.HTML_ATTRIBUTES.ID
            );
        }

        if (this.hasAttribute(jsuf.HTML_ATTRIBUTES.CLASS)) {
            listItem.className = jsuf.getStringAttribute(
                this,
                jsuf.HTML_ATTRIBUTES.CLASS
            );
        }

        if (this.hasAttribute(jsuf.HTML_ATTRIBUTES.TARGET)) {
            link.target = jsuf.getStringAttribute(
                this,
                jsuf.HTML_ATTRIBUTES.TARGET
            );
        }

        if (this.hasAttribute(jsuf.HTML_ATTRIBUTES.REL)) {
            link.rel = jsuf.getStringAttribute(
                this,
                jsuf.HTML_ATTRIBUTES.REL
            );
        }

        while (this.firstChild) {
            link.appendChild(this.firstChild);
        }

        listItem.appendChild(link);
        this.replaceWith(listItem);
    }
}

export { GULiA };