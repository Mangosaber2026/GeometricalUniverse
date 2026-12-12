// @ts-check

import * as jsuf from "#jsuf";
import * as turtle from "#jsturtle";
import * as visuals from "#visuals";

/** @type {HTMLCanvasElement | null} */
const canvas = document.querySelector("#canvas");

if (!canvas) {
    throw new Error("Canvas element not found.");
}

const designs = new visuals.JSDesigns(canvas);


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

    if (!jsuf.isString(color)) {
        throw new TypeError(
            "Supplied color must be a string!"
        );
    }

    const ctx = canvas?.getContext("2d");

    if (!ctx) {
        throw new Error(
            "2D rendering canvas context could not be obtained!"
        );
    }

    ctx.fillStyle = color;

    ctx.fillRect(x, y, width, height);
}


const runCircles6 = document.querySelector("#run-circles6");

if (!runCircles6) {
    throw new TypeError(
        "Button to run circles6 was not found!"
    );
}


function circles6Showcase() {
    if (!canvas) {
        throw new TypeError(
            "Canvas could not be found!"
        );
    }

    designs.circles6({
        radius: 100,
        stepDelay: 10
    });
}

// Only execute when the button is pressed.
runCircles6.addEventListener("click", circles6Showcase);


const runDuoSpiral = document.querySelector("#run-duo-spiral");

if (!runDuoSpiral) {
    throw new TypeError(
        "Button to run duo_spiral was not found!"
    );
}

function duoSpiralShowcase() {
    if (!canvas) {
        throw new TypeError(
            "Canvas could not be found!"
        );
    }

    designs.duoSpiral(
        500,
        10
    );
}

runDuoSpiral.addEventListener("click", duoSpiralShowcase);