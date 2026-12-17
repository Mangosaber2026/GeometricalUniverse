/**
 * This frozen dictionary contains all common custom HTML attribute names and their identifiers.
 * 
 * @example
 * console.log(GU_ATTRS.LEVEL) // level
 */
export const GU_ATTRS: Readonly<{
    // GUAPIEntry
    ARTICLE_ID: "article-id",
    ARTICLE_CLASS: "article-class",
    LEVEL: "level",
    API_TITLE: "api-title",
    DESCRIPTION: "description",
    BASE_CLASSES: "base-classes",
    ACCESS: "access",
    LINKS: "links",
    PARAMETERS: "parameters",
    DRAWING_SHOWCASE: "drawing-showcase",

    // GUHeaderCode
    HEADER_ID: "header-id",
    HEADER_CLASS: "header-class",
    HEADER_TITLE: "header-title",
    HEADING_LEVEL: "heading-level",
    HEADING: "heading",
    CONTENT: "content",

    // GUDetailsSummary
    DETAILS_ID: "details-id",
    DETAILS_CLASS: "details-class",
    SUMMARY: "summary",
    APPEND_CHILD_TO_LIST_ITEM: "append-child-to-list-item",

    // GUFigCaption
    CAPTION: "caption",
    
    // GUHeadingCode
    HEADING_ID: "heading-id",
    HEADING_CLASS: "heading-class",

    // GULiArticle
    LIST_ITEM_ID: "li-id",
    LIST_ITEM_CLASS: "li-class",
    LIST_ITEM_ENABLED: "list-item-enabled",
    HEADING_CODE_ENABLED: "heading-code-enabled",
    
    // GULiCode
    CODE: "code",
    
    // GUFigureImg
    IMAGE: "image",
}>