// @ts-check

import { isHeadingLevel } from "./is-heading.js";
import {
    isString,
    isInteger,
} from "./type-validators.js";

import {
    getStringAttribute,
    getIntegerAttribute,
    transferStringAttribute,
    transferStringAttributeToTextContent,
} from "./attribute_retrievers/index.js";

import {
    HTML_ATTRS,
    GU_ATTRS,
    DATA_SECTION,
    GU_ELEMENTS,
} from "./element_constants/index.js";

import {
    createAnchor,
    createArticle,
    createCode,
    createDetails,
    createDiv,
    createFigCaption,
    createFigure,
    createFooter,
    createHeader,
    createListItem,
    createOrderedList,
    createParagraph,
    createSummary,
    createUnorderedList,
    createHeading,
    createGUAPIEntry,
    createGUDetailsSummary,
    createGUFigCaption,
    createGUHeader,
    createGUHeaderCode,
    createGUHeadingCode,
    createGULiA,
    createGULiArticle,
    createGULiCode,
} from "./html_element_creators/index.js";


export {
    isHeadingLevel,

    isString,
    isInteger,

    getStringAttribute,
    getIntegerAttribute,
    transferStringAttribute,
    transferStringAttributeToTextContent,

    HTML_ATTRS,
    GU_ATTRS,
    DATA_SECTION,
    GU_ELEMENTS,

    createAnchor,
    createArticle,
    createCode,
    createDetails,
    createDiv,
    createFigCaption,
    createFigure,
    createFooter,
    createHeader,
    createListItem,
    createOrderedList,
    createParagraph,
    createSummary,
    createUnorderedList,
    createHeading,
    createGUAPIEntry,
    createGUDetailsSummary,
    createGUFigCaption,
    createGUHeader,
    createGUHeaderCode,
    createGUHeadingCode,
    createGULiA,
    createGULiArticle,
    createGULiCode,
}