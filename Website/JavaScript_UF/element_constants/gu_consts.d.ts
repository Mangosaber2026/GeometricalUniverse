/**
 * This frozen dictionary contains all common custom HTML attribute names and their identifiers.
 * 
 * @example
 * console.log(GU_ATTRIBUTES.LEVEL) // level
 */
export const GU_ATTRIBUTES: Readonly<{
    // GUAPIEntry
    ARTICLE_ID: "article-id",
    ARTICLE_CLASS: "article-class",
    LEVEL: "level",
    API_TITLE: "api-title",
    DESCRIPTION: "description",
    BASE_CLASSES: "base-classes",
    ACCESS: "access",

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

    // GUFigCaption
    CAPTION: "caption",
    
    // GUHeadingCode
    HEADING_ID: "heading-id",
    HEADING_CLASS: "heading-class"
}>