// @ts-check

import * as jsuf from "#jsuf";

class GULiA extends HTMLElement {

    connectedCallback() {

        const listItem = jsuf.createListItem();

        const linkExists = this.hasAttribute(jsuf.HTML_ATTRS.HREF);
        const link = linkExists
            ? jsuf.createAnchor()
            : null;

        jsuf.transferStringAttr(
            this,
            jsuf.HTML_ATTRS.ID,
            listItem,
            jsuf.HTML_ATTRS.ID
        );

        jsuf.transferStringAttr(
            this,
            jsuf.HTML_ATTRS.CLASS,
            listItem,
            jsuf.HTML_ATTRS.CLASS
        );

        if (link) {
            jsuf.transferStringAttr(
                this,
                jsuf.HTML_ATTRS.HREF,
                link,
                jsuf.HTML_ATTRS.HREF
            );

            jsuf.transferStringAttr(
                this,
                jsuf.HTML_ATTRS.TARGET,
                link,
                jsuf.HTML_ATTRS.TARGET
            );

            jsuf.transferStringAttr(
                this,
                jsuf.HTML_ATTRS.REL,
                link,
                jsuf.HTML_ATTRS.REL
            );

            jsuf.transferStringAttrToTextContent(
                this,
                jsuf.GU_ATTRS.CONTENT,
                link
            )
        }
        
        const links = this.querySelectorAll(
            `:scope > [${jsuf.HTML_ATTRS.DATA_SECTION}="${jsuf.GU_ATTRS.LINKS}"]`
        );

        links.forEach(linkElement => {
            listItem.appendChild(linkElement);
        });

        const destination = link ?? listItem;

        while (this.firstChild) {
            destination.appendChild(this.firstChild);
        }

        if (link) { listItem.appendChild(link) }
        
        this.replaceWith(listItem);
    }
}

export { GULiA };