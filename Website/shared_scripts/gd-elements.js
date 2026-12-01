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

class GUHeadingCode extends HTMLElement {

    connectedCallback() {

        const level = Number(this.getAttribute("level"));

        if (!Number.isInteger(level) || level < 1 || level > 6) {
            console.error("GUHeadingCode: Invalid heading level.");
            return;
        }

        const heading = document.createElement(`h${level}`);
        const code = document.createElement("code");

        while (this.firstChild) {
            code.appendChild(this.firstChild);
        }

        heading.appendChild(code);

        this.replaceWith(heading);
    }
}

class GULiCode extends HTMLElement {

    connectedCallback() {

        const listItem = document.createElement("li");
        const code = document.createElement("code");

        if (this.hasAttribute("id")) {
            listItem.id = this.id;
        }

        if (this.hasAttribute("class")) {
            listItem.className = this.className;
        }

        while (this.firstChild) {
            code.appendChild(this.firstChild);
        }

        listItem.appendChild(code);
        this.replaceWith(listItem);
    }
}

class GUFigCaption extends HTMLElement {

    connectedCallback() {

        const figure = document.createElement("figure");
        const figCaption = document.createElement("figcaption");

        if (this.hasAttribute("id")) {
            figure.id = this.id;
        }

        if (this.hasAttribute("class")) {
            figure.className = this.className;
        }

        if (this.hasAttribute("caption")) {
            figCaption.textContent = this.getAttribute("caption");
        }

        while (this.firstChild) {
            figure.appendChild(this.firstChild);
        }

        if (this.hasAttribute("caption")) {
            figure.appendChild(figCaption);
        }
        this.replaceWith(figure);
    }
}

class GULiA extends HTMLElement {

    connectedCallback() {

        const listItem = document.createElement("li");
        const link = document.createElement("a");

        if (this.hasAttribute("href")) {
            link.href = this.getAttribute("href");
        }

        if (this.hasAttribute("id")) {
            listItem.id = this.id;
        }

        if (this.hasAttribute("class")) {
            listItem.className = this.className;
        }

        if (this.hasAttribute("target")) {
            link.target = this.getAttribute("target");
        }

        if (this.hasAttribute("rel")) {
            link.rel = this.getAttribute("rel");
        }

        while (this.firstChild) {
            link.appendChild(this.firstChild);
        }

        listItem.appendChild(link);
        this.replaceWith(listItem);
    }
}

class GUDetailsSummary extends HTMLElement {

    connectedCallback() {

        const details = document.createElement("details");
        const summary = document.createElement("summary");

        if (this.hasAttribute("details-id")) {
            details.id = this.getAttribute("details-id");
        }

        if (this.hasAttribute("details-class")) {
            details.className = this.getAttribute("details-class");
        }

        if (this.hasAttribute("summary")) {
            summary.textContent = this.getAttribute("summary");
        }

        details.open = this.hasAttribute("open");

        details.appendChild(summary);

        while (this.firstChild) {
            details.appendChild(this.firstChild);
        }

        this.replaceWith(details);
    }
}

class GUAPIEntry extends HTMLElement {

    connectedCallback() {

        const gdLiArticle = document.createElement("gu-li-article");
        const gdHeadingCode = document.createElement("gu-h-code");

        if (this.hasAttribute("article-id")) {
            gdLiArticle.setAttribute("id", this.getAttribute("article-id"));
        }

        if (this.hasAttribute("article-class")) {
            gdLiArticle.setAttribute("class", this.getAttribute("article-class"));
        }

        if (this.hasAttribute("level")) {
            gdHeadingCode.setAttribute("level", this.getAttribute("level"));
        }

        if (this.hasAttribute("api-title")) {
            gdHeadingCode.textContent = this.getAttribute("api-title");
        }

        gdLiArticle.appendChild(gdHeadingCode);

        if (this.hasAttribute("description")) {
            const description = document.createElement("p");
            description.textContent = this.getAttribute("description");
            gdLiArticle.appendChild(description);
        }

        while (this.firstChild) {
            gdLiArticle.appendChild(this.firstChild);
        }

        this.replaceWith(gdLiArticle);
    }
}

customElements.define("gu-li-article", GULiArticle);
customElements.define("gu-h-code", GUHeadingCode);
customElements.define("gu-li-code", GULiCode);
customElements.define("gu-figure", GUFigCaption);
customElements.define("gu-li-a", GULiA);
customElements.define("gu-details-summary", GUDetailsSummary);
customElements.define("gu-api-entry", GUAPIEntry);