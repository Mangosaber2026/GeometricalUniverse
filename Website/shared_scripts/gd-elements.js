// @ts-check

import * as jsuf from "#jsuf";

import {
    GUAPIEntry,
    GUDetailsSummary,
    GUFigCaption,
    GUHeader,
    GUHeaderCode,
    GUHeadingCode,
    GULiA,
    GULiArticle,
    GULiCode,
    GUFigureImg,
} from "./HTML_Elements/index.js";


customElements.define(jsuf.GU_ELEMENTS.GU_LI_ARTICLE, GULiArticle);
customElements.define(jsuf.GU_ELEMENTS.GU_HEADING_CODE, GUHeadingCode);
customElements.define(jsuf.GU_ELEMENTS.GU_LI_CODE, GULiCode);
customElements.define(jsuf.GU_ELEMENTS.GU_FIG_CAPTION, GUFigCaption);
customElements.define(jsuf.GU_ELEMENTS.GU_LI_A, GULiA);
customElements.define(jsuf.GU_ELEMENTS.GU_DETAILS_SUMMARY, GUDetailsSummary);
customElements.define(jsuf.GU_ELEMENTS.GU_API_ENTRY, GUAPIEntry);
customElements.define(jsuf.GU_ELEMENTS.GU_HEADER, GUHeader);
customElements.define(jsuf.GU_ELEMENTS.GU_HEADER_CODE, GUHeaderCode);
customElements.define(jsuf.GU_ELEMENTS.GU_FIGURE_IMG, GUFigureImg);


document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest("a[href]");

    if (!(link instanceof HTMLAnchorElement)) return;

    // Only process links that navigate within the current page.
    const url = new URL(link.href, document.baseURI);

    if (
        url.origin !== location.origin ||
        url.pathname !== location.pathname ||
        url.search !== location.search ||
        !url.hash
    ) return;

    let targetId;

    try {
        targetId = decodeURIComponent(url.hash.slice(1));
    } catch {
        return;
    }

    const target = document.getElementById(targetId);

    if (!target) return;

    // Restart the animation, even if it is already running.
    target.classList.remove("gu-target-highlight");

    void target.offsetWidth;

    target.classList.add("gu-target-highlight");
});