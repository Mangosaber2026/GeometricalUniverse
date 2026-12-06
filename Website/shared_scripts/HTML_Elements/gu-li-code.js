// @ts-check

import * as jsuf from "#jsuf";

class GULiCode extends HTMLElement {

    connectedCallback() {

        const listItem = jsuf.createListItem();
        const code = jsuf.createCode();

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

        while (this.firstChild) {
            code.appendChild(this.firstChild);
        }

        listItem.appendChild(code);
        
        this.replaceWith(listItem);
    }
}

export { GULiCode };