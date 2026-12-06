// @ts-check

import * as jsuf from "#jsuf";

class GULiArticle extends HTMLElement {

    connectedCallback() {

        const listItem = jsuf.createListItem();
        const article = jsuf.createArticle();

        jsuf.transferStringAttribute(
            this,
            jsuf.HTML_ATTRS.ID,
            article,
            jsuf.HTML_ATTRS.ID
        );

        jsuf.transferStringAttribute(
            this,
            jsuf.HTML_ATTRS.CLASS,
            article,
            jsuf.HTML_ATTRS.CLASS
        );

        while (this.firstChild) {
            article.appendChild(this.firstChild);
        }

        listItem.appendChild(article);

        this.replaceWith(listItem);
    }
}

export { GULiArticle };