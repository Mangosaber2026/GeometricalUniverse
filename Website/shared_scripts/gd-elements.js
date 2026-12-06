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