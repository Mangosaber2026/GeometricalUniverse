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

export { GUFigCaption };