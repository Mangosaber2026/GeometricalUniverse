// @ts-check

import * as jsuf from "#jsuf";
import * as turtle from "#jsturtle";
import * as visuals from "#visuals";

/** @type {HTMLCanvasElement | null} */
const canvas = document.querySelector("#canvas");

if (canvas === null) {
    throw new Error("Canvas element not found.");
}

const designs = new visuals.JSDesigns(canvas);
const JSTurtle = new turtle.CanvasTurtle(canvas);


/**
 * This function retrieves a button from the HTML page with a button ID.
 * 
 * @param {string} name
 * @param {Document} HTMLDocument
 */
function getButton(name, HTMLDocument) {
    const someButton = HTMLDocument.querySelector(`#${name}`);

    if (!someButton) {
        throw new TypeError(
            `Button with the ID ${name} was not found!`
        );
    }

    return someButton;
}


/**
 * @param {number} x 
 * @param {number} y 
 * @param {number} width 
 * @param {number} height 
 * @param {string} color
 * @returns {void}
 */
function drawFilledRect(x, y, width, height, color) {

    if (
        !Number.isFinite(x) ||
        !Number.isFinite(y) ||
        !Number.isFinite(width) ||
        !Number.isFinite(height)
    ) {
        throw new TypeError(
            "Coordinates and dimensions of the rectangle must be finite numbers!"
        );
    }

    jsuf.validateString(color, "color");

    // @ts-ignore
    const ctx = JSTurtle.createContext2D(canvas);

    ctx.fillStyle = color;

    ctx.fillRect(x, y, width, height);
}


// CIRCLES6 SECTION
const runCircles6 = getButton("run-circles6", document);

runCircles6.addEventListener("click", () => {
    if (!canvas) {
        throw new TypeError(
            "Canvas could not be found!"
        );
    }

    JSTurtle.circles6({
        radius: 120,
        sections: 120,
        time: 5000,
        fill: false
    });
});


// DUO SPIRAL SECTION
const runDuoSpiral = getButton("run-duo-spiral", document);

runDuoSpiral.addEventListener("click", () => {
    designs.duoSpiral(
        500,
        10
    );
});


// STAR OF DAVID SECTION
const runStarOfDavid = getButton("run-star-of-david", document);

runStarOfDavid.addEventListener("click", () => {
    designs.starOfDavid({
        sideLength: 150,
        sections: 50,
        stepDelay: 0
    });
});


// HEXAFLOWER TRI SECTION
const runHexaflowerTri = getButton("run-hexaflower-tri", document);

runHexaflowerTri.addEventListener("click", () => {
    designs.hexaflowerTri({
        sideLength: 150,
        sections: 1,
        stepDelay: 1
    });
});