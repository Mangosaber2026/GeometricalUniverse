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

export { GULiA };