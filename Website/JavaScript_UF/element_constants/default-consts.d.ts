/**
 * This frozen dictionary contains common HTML attribute names and their identifiers.
 * 
 * @example
 * console.log(HTML_ATTRS.ID) // id
 */
export const HTML_ATTRS: Readonly<{
    ID: "id",
    CLASS: "class",
    OPEN: "open",
    DATA_SECTION: "data-section",

    // LINKS 
    TARGET: "target",
    HREF: "href",
    REL: "rel",

    // IMAGES 
    SRC: "src",
    ALT: "alt",
}>


export const HTML_ELEMENTS: Readonly<{
    // Document structure
    HEADER: "header",
    FOOTER: "footer",
    ARTICLE: "article",

    // Text
    PARAGRAPH: "p",
    CODE: "code",

    // Headings
    H1: "h1",
    H2: "h2",
    H3: "h3",
    H4: "h4",
    H5: "h5",
    H6: "h6",

    // Lists and links
    UNORDERED_LIST: "ul",
    ORDERED_LIST: "ol",
    LIST_ITEM: "li",
    ANCHOR: "a",

    // Figures
    FIGURE: "figure",
    FIGCAPTION: "figcaption",

    // Interactive elements
    DETAILS: "details",
    SUMMARY: "summary",

    // General containers
    DIV: "div"
}>