// @ts-check

import * as jsuf from "#jsuf";

class GUAPIEntry extends HTMLElement {

    connectedCallback() {

        const guLiArticleEnabled = this.hasAttribute(
            jsuf.GU_ATTRS.LIST_ITEM_ENABLED
        )
            ? jsuf.getBooleanAttr(
                this,
                jsuf.GU_ATTRS.LIST_ITEM_ENABLED
            )
            : true;

        const guLiArticle = jsuf.createGULiArticle();
        guLiArticle.setAttribute(
            jsuf.GU_ATTRS.LIST_ITEM_ENABLED,
            `${guLiArticleEnabled}`
        )

        const headingCodeEnabled = this.hasAttribute(
            jsuf.GU_ATTRS.HEADING_CODE_ENABLED
        )
            ? jsuf.getBooleanAttr(
                this,
                jsuf.GU_ATTRS.HEADING_CODE_ENABLED
            )
            : true;

        const guHeader = headingCodeEnabled
            ? jsuf.createGUHeaderCode()
            : jsuf.createGUHeader();

        // ATTRIBUTE MAPPINGS

        const ATTRIBUTE_MAPPINGS = [

            {
                sourceAttribute: jsuf.GU_ATTRS.ARTICLE_ID,
                targetElement: guLiArticle,
                targetAttribute: jsuf.HTML_ATTRS.ID
            },

            {
                sourceAttribute: jsuf.GU_ATTRS.ARTICLE_CLASS,
                targetElement: guLiArticle,
                targetAttribute: jsuf.HTML_ATTRS.CLASS
            },

            {
                sourceAttribute: jsuf.GU_ATTRS.LIST_ITEM_ID,
                targetElement: guLiArticle,
                targetAttribute: jsuf.GU_ATTRS.LIST_ITEM_ID
            },

            {
                sourceAttribute: jsuf.GU_ATTRS.LIST_ITEM_CLASS,
                targetElement: guLiArticle,
                targetAttribute: jsuf.GU_ATTRS.LIST_ITEM_CLASS
            },

            {
                sourceAttribute: jsuf.GU_ATTRS.LEVEL,
                targetElement: guHeader,
                targetAttribute: jsuf.GU_ATTRS.HEADING_LEVEL
            },

            {
                sourceAttribute: jsuf.GU_ATTRS.API_TITLE,
                targetElement: guHeader,
                targetAttribute: jsuf.GU_ATTRS.HEADER_TITLE
            },

            {
                sourceAttribute: jsuf.GU_ATTRS.DESCRIPTION,
                targetElement: guHeader,
                targetAttribute: jsuf.GU_ATTRS.CONTENT
            }

        ];

        // APPLY ATTRIBUTE MAPPINGS

        ATTRIBUTE_MAPPINGS.forEach(
            ({ sourceAttribute, targetElement, targetAttribute }) => {
                jsuf.transferStringAttr(
                    this,
                    sourceAttribute,
                    targetElement,
                    targetAttribute
                );
            }
        );

        // DESCRIPTION ELEMENTS

        const descriptions = jsuf.querySelectAll(
            this,
            jsuf.HTML_ATTRS.DATA_SECTION,
            jsuf.GU_ATTRS.DESCRIPTION
        );

        descriptions.forEach(description => {
            guHeader.appendChild(description);
        });

        guLiArticle.appendChild(guHeader);

        const rawParameters = this.getAttribute(jsuf.GU_ATTRS.PARAMETERS);

        const modifiedParameters = rawParameters
            ? rawParameters
                .split(";")
                .map(rawParameter => rawParameter.trim())
                .filter(Boolean)
            : [];

        const parameterCount = modifiedParameters.length;

        if (parameterCount > 0) {
            const parametersWord = parameterCount === 1
                ? "Parameter: "
                : "Parameters: ";

            const parametersParagraph = jsuf.createParagraph();
            const parametersCode = jsuf.createCode();

            parametersParagraph.append(parametersWord);

            parametersCode.textContent = modifiedParameters.join("; ");

            parametersParagraph.appendChild(parametersCode);

            guLiArticle.appendChild(parametersParagraph);
        }

        // BASE CLASSES

        if (this.hasAttribute(jsuf.GU_ATTRS.BASE_CLASSES)) {

            const baseClasses = jsuf.getStringAttr(
                this,
                jsuf.GU_ATTRS.BASE_CLASSES
            )
                .split(/,|\n/)
                .map(cls => cls.trim())
                .filter(Boolean);

            if (baseClasses.length > 0) {

                const paragraph = jsuf.createParagraph(
                    baseClasses.length === 1
                        ? "Base Class: "
                        : "Base Classes: "
                    );

                if (baseClasses.length === 1) {

                    const code = jsuf.createCode(baseClasses[0]);

                    paragraph.append(code);

                } else {

                    const unsortedList = jsuf.createUnorderedList();

                    baseClasses.forEach(cls => {

                        const listItem = jsuf.createListItem();
                        const code = jsuf.createCode(cls);

                        listItem.appendChild(code);
                        unsortedList.appendChild(listItem);

                    });

                    guLiArticle.appendChild(unsortedList);

                }

                guLiArticle.appendChild(paragraph);

            }
        }

        if (this.hasAttribute(jsuf.GU_ATTRS.ACCESS)) {

            const paragraph = jsuf.createParagraph();
            const code = jsuf.createCode(
                jsuf.getStringAttr(
                    this,
                    jsuf.GU_ATTRS.ACCESS
                )
            );

            const accessWord = jsuf.GU_ATTRS.ACCESS;
            paragraph.append(`${accessWord.slice(0, 1).toUpperCase() + accessWord.slice(1)}: `, code);

            guLiArticle.appendChild(paragraph);

        }

        const links = jsuf.querySelectAll(
            this,
            jsuf.HTML_ATTRS.DATA_SECTION,
            jsuf.GU_ATTRS.LINKS
        );

        links.forEach(link => {
            guLiArticle.appendChild(link);
        });

        while (this.firstChild) {
            guLiArticle.appendChild(this.firstChild);
        }

        this.replaceWith(guLiArticle);

    }
}

export { GUAPIEntry };