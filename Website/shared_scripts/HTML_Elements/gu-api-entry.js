// @ts-check

import * as jsuf from "#jsuf";

class GUAPIEntry extends HTMLElement {

    connectedCallback() {

        const guLiArticle = document.createElement("gu-li-article");
        const guHeaderCode = document.createElement("gu-header-code");

        // ATTRIBUTE MAPPINGS

        const ATTRIBUTE_MAPPINGS = [

            {
                sourceAttribute: jsuf.GU_ATTRIBUTES.ARTICLE_ID,
                targetElement: guLiArticle,
                targetAttribute: jsuf.HTML_ATTRIBUTES.ID
            },

            {
                sourceAttribute: jsuf.GU_ATTRIBUTES.ARTICLE_CLASS,
                targetElement: guLiArticle,
                targetAttribute: jsuf.HTML_ATTRIBUTES.CLASS
            },

            {
                sourceAttribute: jsuf.GU_ATTRIBUTES.LEVEL,
                targetElement: guHeaderCode,
                targetAttribute: jsuf.GU_ATTRIBUTES.HEADING_LEVEL
            },

            {
                sourceAttribute: jsuf.GU_ATTRIBUTES.API_TITLE,
                targetElement: guHeaderCode,
                targetAttribute: jsuf.GU_ATTRIBUTES.HEADER_TITLE
            },

            {
                sourceAttribute: jsuf.GU_ATTRIBUTES.DESCRIPTION,
                targetElement: guHeaderCode,
                targetAttribute: jsuf.GU_ATTRIBUTES.CONTENT
            }

        ];

        // APPLY ATTRIBUTE MAPPINGS

        ATTRIBUTE_MAPPINGS.forEach(
            ({ sourceAttribute, targetElement, targetAttribute }) => {

                jsuf.transferStringAttribute(
                    this,
                    sourceAttribute,
                    targetElement,
                    targetAttribute
                );

            }
        );

        // DESCRIPTION ELEMENTS

        const descriptions = this.querySelectorAll(
            `:scope > [${jsuf.HTML_ATTRIBUTES.DATA_SECTION}="${jsuf.GU_ATTRIBUTES.DESCRIPTION}"]`
        );

        descriptions.forEach(description => {
            guHeaderCode.appendChild(description);
        });

        guLiArticle.appendChild(guHeaderCode);

        // BASE CLASSES

        if (this.hasAttribute(jsuf.GU_ATTRIBUTES.BASE_CLASSES)) {

            const baseClasses = jsuf.getStringAttribute(
                this,
                jsuf.GU_ATTRIBUTES.BASE_CLASSES
            )
                .split(/,|\n/)
                .map(cls => cls.trim())
                .filter(Boolean);

            if (baseClasses.length > 0) {

                const paragraph = jsuf.createParagraph(
                    baseClasses.length === 1
                        ? "Base Class: "
                        : "Base Classes: ");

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

        if (this.hasAttribute(jsuf.GU_ATTRIBUTES.ACCESS)) {

            const paragraph = jsuf.createParagraph();
            const code = jsuf.createCode(
                jsuf.getStringAttribute(
                    this,
                    jsuf.GU_ATTRIBUTES.ACCESS
                )
            );

            paragraph.append("Access: ", code);

            guLiArticle.appendChild(paragraph);

        }

        while (this.firstChild) {
            guLiArticle.appendChild(this.firstChild);
        }

        this.replaceWith(guLiArticle);

    }
}

export { GUAPIEntry };