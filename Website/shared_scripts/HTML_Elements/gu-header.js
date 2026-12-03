class GUHeader extends HTMLElement {

    connectedCallback() {

        const header = document.createElement("header");
        
        if (this.hasAttribute("heading-level")) {
            const headingLevel = this.getAttribute("heading-level");
            const heading = document.createElement("h${headingLevel}");
            header.appendChild(heading);

            if (this.hasAttribute("header-title")) {
                heading.textContent = this.getAttribute("header-title");
            }
        }

        this.replaceWith(header)
    }
}

export { GUHeader };