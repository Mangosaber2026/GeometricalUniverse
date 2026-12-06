// @ts-check

import * as jsuf from "#jsuf";

class GULiA extends HTMLElement {

    connectedCallback() {

        const listItem = jsuf.createListItem();
        const link = jsuf.createAnchor();

        jsuf.transferStringAttribute(
            this,
            jsuf.HTML_ATTRS.HREF,
            link,
            jsuf.HTML_ATTRS.HREF
        );

        jsuf.transferStringAttribute(
            this,
            jsuf.HTML_ATTRS.ID,
            listItem,
            jsuf.HTML_ATTRS.ID
        );

        jsuf.transferStringAttribute(
            this,
            jsuf.HTML_ATTRS.CLASS,
            listItem,
            jsuf.HTML_ATTRS.CLASS
        );

        jsuf.transferStringAttribute(
            this,
            jsuf.HTML_ATTRS.TARGET,
            link,
            jsuf.HTML_ATTRS.TARGET
        );

        jsuf.transferStringAttribute(
            this,
            jsuf.HTML_ATTRS.REL,
            link,
            jsuf.HTML_ATTRS.REL
        );

        while (this.firstChild) {
            link.appendChild(this.firstChild);
        }

        listItem.appendChild(link);
        
        this.replaceWith(listItem);
    }
}

export { GULiA };