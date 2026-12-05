// @ts-check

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

export { GULiCode };