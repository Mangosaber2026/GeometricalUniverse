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

        const descriptions = this.querySelectorAll(
            ':scope > [data-section="description"]'
        );
        if (descriptions) {
            descriptions.forEach(description => {
                gdLiArticle.appendChild(description);
            });
        }
        

        if (this.hasAttribute("base-classes")) {
            const baseClasses = this.getAttribute("base-classes")
                .split(/,|\n/)
                .map(cls => cls.trim())
                .filter(Boolean);

            if (baseClasses.length > 0) {
                const baseClassesParagraph = document.createElement("p");
                
                baseClassesParagraph.append(
                    baseClasses.length === 1 ? "Base Class: " : "Base Classes: "
                );

                if (baseClasses.length === 1) {
                    const code = document.createElement("code");
                    code.textContent = baseClasses[0];
                    baseClassesParagraph.append(code);
                    gdLiArticle.appendChild(baseClassesParagraph);
                } else {
                    const unsortedList = document.createElement("ul");
                    
                    baseClasses.forEach(cls => {
                        const listItem = document.createElement("li");
                        const code = document.createElement("code");
                        code.textContent = cls;
                        listItem.appendChild(code);
                        unsortedList.appendChild(listItem);
                    });
                    gdLiArticle.appendChild(baseClassesParagraph);
                    gdLiArticle.appendChild(unsortedList);
                }
            }
        }

        if (this.hasAttribute("access")) {
            const paragraph = document.createElement("p");
            const code = document.createElement("code");
            code.textContent = this.getAttribute("access");
            paragraph.append("Access: ", code);
            gdLiArticle.appendChild(paragraph);
        }

        while (this.firstChild) {
            gdLiArticle.appendChild(this.firstChild);
        }

        this.replaceWith(gdLiArticle);
    }
}

export { GUAPIEntry };