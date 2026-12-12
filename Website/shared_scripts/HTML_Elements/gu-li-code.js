// @ts-check

import * as jsuf from "#jsuf";

class GULiCode extends HTMLElement {

    connectedCallback() {

        const listItem = jsuf.createListItem();
        const code = jsuf.createCode();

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

        jsuf.transferStringAttrToTextContent(
            this,
            jsuf.GU_ATTRS.CONTENT,
            code
        );

        const codeElements = this.querySelectorAll(
            `:scope > [${jsuf.HTML_ATTRS.DATA_SECTION}="${jsuf.GU_ATTRS.CODE}"]`
        );

        codeElements.forEach(codeElement => {
            listItem.appendChild(codeElement);
        });

        while (this.firstChild) {
            code.appendChild(this.firstChild);
        }

        listItem.appendChild(code);
        
        this.replaceWith(listItem);
    }
}

export { GULiCode };