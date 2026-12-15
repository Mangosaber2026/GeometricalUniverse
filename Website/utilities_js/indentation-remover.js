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
                                    <gd-heading-code level="4">
                                        shapes_radius_dict()
                                    </gd-heading-code>

                                    <p>
                                        This function creates and returns a dictionary containing the function names 
                                        mapped with their corresponding functions which only take the parameter <code>radius</code>.
                                    </p>

                                    <p>
                                        Parent class of functions: <code>Shapes</code>
                                    </p>

                                    <p>
                                        Access:
                                        <code>
                                            gd.shapes_radius_dict()
                                        </code>
                                    </p>

                                    <p>
                                        Note: <code>radius</code> parameter accepts any positive rational number.
                                    </p>
    `,
    4
)

console.log(result)