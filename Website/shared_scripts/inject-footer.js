// @ts-check

const fs = require("node:fs/promises");
const path = require("node:path");

const websiteRoot = path.resolve(__dirname, "..");


const htmlFile = "index.html"

const templatePath = path.join(
    websiteRoot,
    "shared_html",
    "footer.html"
)

const htmlFiles = [
    path.join(websiteRoot, htmlFile),

    path.join(
        websiteRoot,
        "projects",
        "geometricaldomination",
        htmlFile
    )
];

function normalizeWhitespace(html) {
    return html.replace(/\s+/g, " ").trim();
}

function templateExists(htmlContent, templateContent) {
    const normalizedHTML = normalizeWhitespace(htmlContent);
    const normalizedTemplate = normalizeWhitespace(templateContent);

    if (normalizedTemplate.length === 0) {
        return false
    }

    return normalizedHTML.includes(normalizedTemplate)
}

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

injectFooter().catch(error => {
    console.log("Footer injection failed:", error);
    process.exitCode = 1;
});