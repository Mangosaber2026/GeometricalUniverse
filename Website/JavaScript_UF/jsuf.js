// @ts-check

import { isHeadingLevel } from "./is_heading.js";
import {
    isString,
    isInteger,
} from "./type_validators.js";

import {
    getStringAttribute,
    getIntegerAttribute,
    transferStringAttribute,
    transferStringAttributeToTextContent,
} from "./attribute_retrievers/index.js";

import {
    HTML_ATTRIBUTES,
    GU_ATTRIBUTES,
    DATA_SECTION,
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
} from "./html_element_creators/index.js";


export {
    isHeadingLevel,

    isString,
    isInteger,

    getStringAttribute,
    getIntegerAttribute,
    transferStringAttribute,
    transferStringAttributeToTextContent,

    HTML_ATTRIBUTES,
    GU_ATTRIBUTES,
    DATA_SECTION,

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
}