// @ts-check


/**
 * @param {string} text
 * @param {number} amount
 * @returns {string}
 */
function removeIndentation(text, amount) {
    
    return text 
        .split("\n")
        .map(line => line.replace(new RegExp(`^\\s{0,${amount}}`), ""))
        .join("\n")
}

const result = removeIndentation(
    `
        * {
            box-sizing: border-box;
        }

        html {
            scroll-behavior: smooth;
        }

        p {
            font-family: Arial, Helvetica, sans-serif;
        }

        h2 {
            text-decoration: underline;
            color: rgb(0, 183, 255);
        }

        :root {
            --heading-three-color: rgb(14, 95, 216);
        }

        h3 {
            text-decoration: dashed;
            color: var(--heading-three-color);
        }

        code {
            font-size: larger;
        }

        h6 {
            font-size: small;
        }

        .page-layout {
            display: grid;
            grid-template-columns: 300px minmax(0, 1fr);
            gap: 25px;
        }

        .sidebar {
            padding: 20px;
            border-right: 1px solid #ccc;
            position: sticky;
            top: 20px;
            align-self: self-start;
            max-height: calc(100vh - 40px);
            overflow-y: auto;
            overflow-x: auto;
            width: 100%;
            min-width: 0;
        }

        .sidebar summary,
        .sidebar a {
            white-space: nowrap;
            font-family: Arial, Helvetica, sans-serif;
        }

        .sidebar nav {
            width: max-content;
            min-width: 100%;
        }

        #page-header h1 {
            color: green;
            text-decoration: green underline;
        }

        .showcase-grid {
            display: grid;

            grid-template-columns: 
                repeat(auto-fit, minmax(min(100%, 200px), 1fr));

            gap: 20px;
        }

        .showcase-grid figure {
            display: flex;
            flex-direction: column;
            position: relative;
            margin: 0;
        }

        .showcase-grid figcaption {
            margin-top: auto;

            position: absolute;
            inset: 0;

            display: grid;
            place-items: center;

            background-color: rgba(0, 0, 0, 0.45);
            color: white;

            opacity: 0;
            transition: opacity 0.3s ease;
        }

        .showcase-grid figure:hover figcaption {
            opacity: 1;
        }

        .showcase-grid img {
            width: 100%;
            height: auto;
        }
        
        .sub-features summary {
            color: var(--heading-three-color);
        }

        ol > li:has(> details > summary)::marker {
            color: var(--heading-three-color);
        }

        details > summary {
            cursor: pointer;
        }

        #website-footer {
            border-top: 2px solid blue;
            padding: 20px;
            margin-top: 60px;
            border-radius: 10px;
        }
    `,
    8
)

console.log(result)