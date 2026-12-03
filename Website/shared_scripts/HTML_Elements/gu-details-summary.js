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

export { GUDetailsSummary };