// @ts-check

import * as jsuf from "#jsuf";

class GULiArticle extends HTMLElement {

    connectedCallback() {

        const listItemEnabled = this.hasAttribute(
            jsuf.GU_ATTRS.LIST_ITEM_ENABLED
        )
            ? jsuf.getBooleanAttr(
                this,
                jsuf.GU_ATTRS.LIST_ITEM_ENABLED
            )
            : true;

        const listItem = listItemEnabled 
            ? jsuf.createListItem()
            : null;
        const article = jsuf.createArticle();

        jsuf.transferStringAttr(
            this,
            jsuf.HTML_ATTRS.ID,
            article,
            jsuf.HTML_ATTRS.ID
        );

        jsuf.transferStringAttr(
            this,
            jsuf.HTML_ATTRS.CLASS,
            article,
            jsuf.HTML_ATTRS.CLASS
        );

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

        while (this.firstChild) {
            article.appendChild(this.firstChild);
        }

        listItem
            ? (listItem.appendChild(article), this.replaceWith(listItem))
            : this.replaceWith(article);
    }
}

export { GULiArticle };