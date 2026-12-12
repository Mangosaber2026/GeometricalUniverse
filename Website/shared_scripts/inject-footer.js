// @ts-check

import * as fs from "node:fs/promises";
import * as path from "node:path";
import { fileURLToPath } from "node:url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


/**
 * The absolute path of the current directory.
 */
const websiteRoot = path.resolve(__dirname, "..");


/**
 * Source code of main page of GeometricalUniverse
 */
const htmlFile = "index.html";


/**
 * The file that contains the template footer HTML code.
 */
const templatePath = path.join(
    websiteRoot,
    "shared_html",
    "footer.html"
);


/**
 * Creates absolute path of the GeometricalUniverse and GeometricalDomination main page.
 */
const htmlFiles = [
    path.join(websiteRoot, htmlFile),

    path.join(
        websiteRoot,
        "projects",
        "geometricaldomination",
        htmlFile
    )
];


/**
 * This function removes white space around the code.
 * 
 * @param {string} html 
 * @returns {string}
 */
function normalizeWhitespace(html) {
    return html.replace(/\s+/g, " ").trim();
}


/**
 * This function checks whether template already exists in the HTML code.
 * 
 * @param {string} htmlContent 
 * @param {string} templateContent 
 * @returns {boolean}
 */
function templateExists(htmlContent, templateContent) {
    const normalizedHTML = normalizeWhitespace(htmlContent);
    const normalizedTemplate = normalizeWhitespace(templateContent);

    if (normalizedTemplate.length === 0) {
        return false
    }

    return normalizedHTML.includes(normalizedTemplate)
}


/**
 * This function inserts the template footer into the source HTML code and returns it.
 * 
 * @param {string} htmlContent 
 * @param {string} templateContent 
 * @returns {string}
 */
function insertTemplate(htmlContent, templateContent) {
    if (templateExists(htmlContent, templateContent)) {
        return htmlContent
    }


    const closingBodyTag = /<\/main\s*>/i;

    if (!closingBodyTag.test(htmlContent)) {
        throw new Error("Could not find the closing </body>")
    }

    return htmlContent.replace(
        closingBodyTag,
        closingTag => `${templateContent}\n${closingBodyTag}`
    )
}


/**
 * This function edites the source HTML code to check whether the template footer HTML code exists in 
 * the source code. If yes, nothing happens, otherwise, the template is inserted into the source code 
 * and saved in the file.
 * 
 * @returns {Promise<void>}
 */
async function injectFooter() {
    const templateContent = await fs.readFile(templatePath, "utf8");

    for (const htmlFile of htmlFiles) {
        const htmlContent = await fs.readFile(htmlFile, "utf8");

        const updatedHTML = insertTemplate(
            htmlContent,
            templateContent
        )

        if (updatedHTML !== htmlContent) {
            await fs.writeFile(htmlFile, updatedHTML, "utf8");

            console.log(`Footer inserted: ${path.relative(websiteRoot, htmlFile)}`);
        } else {
            console.log(`Footer already exists: ${path.relative(websiteRoot, htmlFile)}`);
        }
    }
}


/**
 * Triggers the injection, if an error occurs, nomatter the type, the process stops and 
 * exit code becomes 1.
 */
injectFooter().catch(error => {
    console.log("Footer injection failed:", error);
    process.exitCode = 1;
});