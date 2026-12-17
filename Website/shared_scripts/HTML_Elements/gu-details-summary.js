// @ts-check

import * as jsuf from "#jsuf";

class GUDetailsSummary extends HTMLElement {

    connectedCallback() {

        const listItem = this.hasAttribute(jsuf.GU_ATTRS.LIST_ITEM_ENABLED)
            ? jsuf.getBooleanAttr(this, jsuf.GU_ATTRS.LIST_ITEM_ENABLED)
                ? jsuf.createListItem()
                : false
            : false;

        const appendChildToListItem = this.hasAttribute(jsuf.GU_ATTRS.APPEND_CHILD_TO_LIST_ITEM)
            ? jsuf.getBooleanAttr(this, jsuf.GU_ATTRS.APPEND_CHILD_TO_LIST_ITEM)
            : false;

        if (appendChildToListItem && !listItem) {
            throw new Error(
                "Append children to list item can not be true if the list item is not enabled in the first place!"
            );
        }

        const details = jsuf.createDetails();

        const summaryExists = this.hasAttribute(jsuf.GU_ATTRS.SUMMARY);
        const summary = summaryExists ? jsuf.createSummary() : null;

        const contentExists = this.hasAttribute(jsuf.GU_ATTRS.CONTENT);
        const contentParagraph = contentExists ? jsuf.createParagraph() : null;

        if (listItem) {      
            jsuf.transferStringAttr(
                this,
                jsuf.GU_ATTRS.LIST_ITEM_ID,
                listItem,
                jsuf.HTML_ATTRS.ID
            );

            jsuf.transferStringAttr(
                this,
                jsuf.GU_ATTRS.LIST_ITEM_CLASS,
                listItem,
                jsuf.HTML_ATTRS.CLASS
            );
        }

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

        if (listItem) { listItem.appendChild(details) }

        while (this.firstChild) {
            appendChildToListItem && listItem
                ? listItem.appendChild(this.firstChild)
                : details.appendChild(this.firstChild);
        }

        listItem
            ? this.replaceWith(listItem)
            : this.replaceWith(details);
    }
}

export { GUDetailsSummary };