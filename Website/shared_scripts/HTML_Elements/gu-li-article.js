// @ts-check

class GULiArticle extends HTMLElement {

    connectedCallback() {

        const listItem = document.createElement("li");
        const article = document.createElement("article");

        if (this.hasAttribute("id")) {
            article.id = this.id
        }

        if (this.hasAttribute("class")) {
            article.className = this.className
        }

        while (this.firstChild) {
            article.appendChild(this.firstChild);
        }

        listItem.appendChild(article);

        this.replaceWith(listItem);
    }
}

export { GULiArticle };