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

export { GUHeadingCode };