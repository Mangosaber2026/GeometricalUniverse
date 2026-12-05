// @ts-check

import { GUAPIEntry } from "./HTML_Elements/gu-api-entry.js";
import { GULiArticle } from "./HTML_Elements/gu-li-article.js";
import { GUHeadingCode } from "./HTML_Elements/gu-heading-code.js";
import { GULiCode } from "./HTML_Elements/gu-li-code.js";
import { GUFigCaption } from "./HTML_Elements/gu-fig-caption.js";
import { GULiA } from "./HTML_Elements/gu-li-a.js";
import { GUDetailsSummary } from "./HTML_Elements/gu-details-summary.js";
import { GUHeader } from "./HTML_Elements/gu-header.js";
import { GUHeaderCode } from "./HTML_Elements/gu-header-code.js";


customElements.define("gu-li-article", GULiArticle);
customElements.define("gu-h-code", GUHeadingCode);
customElements.define("gu-li-code", GULiCode);
customElements.define("gu-figure", GUFigCaption);
customElements.define("gu-li-a", GULiA);
customElements.define("gu-details-summary", GUDetailsSummary);
customElements.define("gu-api-entry", GUAPIEntry);
customElements.define("gu-header", GUHeader);
customElements.define("gu-header-code", GUHeaderCode);