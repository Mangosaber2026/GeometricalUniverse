// @ts-check

import { isHeadingLevel } from "./is-heading.js";
import {
    isString,
    isInteger,
    isNumber,
    isNonNegativeNum,
    isBoolean,
    isBooleanString,
    isElement,
    isParentNode,
    validateBoolean,
    validateInteger,
    validateNonNegativeInteger,
    validateNonNegativeNum,
    validatePositiveNum,
    validateString,
    validateFiniteNum,
    validatePositiveInteger,
} from "./type-validators.js";

import {
    getStringAttr,
    getIntegerAttr,
    transferStringAttr,
    transferStringAttrToTextContent,
    getBooleanAttr,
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
    createImage,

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

import {
    AttributeError,
    ConstraintError,
} from "./custom_errors/index.js";

import {
    DEVELOPER_EMOTIONS,
} from "./custom_defined_emojis/index.js";

import {
    querySelectAll,
} from "./scope_child_retrievers/index.js";

import {
    radians,
    degrees,
    arcTrigMaxMin,
    cosine,
    sine,
} from "./math/index.js";


export {
    isHeadingLevel,

    isString,
    isInteger,
    isNumber,
    isNonNegativeNum,
    isBoolean,
    isBooleanString,
    isElement,
    isParentNode,
    validateBoolean,
    validateInteger,
    validateNonNegativeInteger,
    validateNonNegativeNum,
    validatePositiveNum,
    validateString,
    validateFiniteNum,
    validatePositiveInteger,

    getStringAttr,
    getIntegerAttr,
    transferStringAttr,
    transferStringAttrToTextContent,
    getBooleanAttr,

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
    createImage,
    createGUAPIEntry,
    createGUDetailsSummary,
    createGUFigCaption,
    createGUHeader,
    createGUHeaderCode,
    createGUHeadingCode,
    createGULiA,
    createGULiArticle,
    createGULiCode,

    AttributeError,
    ConstraintError,

    DEVELOPER_EMOTIONS,

    querySelectAll,

    radians,
    degrees,
    arcTrigMaxMin,
    cosine,
    sine,
}