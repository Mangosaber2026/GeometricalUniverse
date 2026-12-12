// @ts-check

import * as jsuf from "#jsuf";
import * as turtle from "#jsturtle";

/** @type {HTMLCanvasElement | null} */
const canvas = document.querySelector("#canvas");

if (!canvas) {
    throw new Error("Canvas element not found.");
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

const time = 50;
const sections = 360;
const turtleCount = 6;

/** @type {ReturnType<typeof setInterval> | null} */
let interval = null;

function startCircles6Showcase() {

    // Stop any previous animation.
    if (interval !== null) {
        clearInterval(interval);
        interval = null;
    }

    if (!canvas) {
        throw new TypeError(
            "Canvas could not be found!"
        );
    }

    // Clear the previous drawing.
    const ctx = canvas.getContext("2d");

    if (!ctx) {
        throw new TypeError(
            "2D context could not be retrieved!"
        );
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Create six fresh turtles.
    /** @type {turtle.CanvasTurtle[]} */
    const turtleList = [];

    for (let tlNum = 0; tlNum < turtleCount; tlNum++) {
        const tls = new turtle.CanvasTurtle(canvas);

        tls.left(tlNum * 60);
        tls.setPenColor(`hsl(${tlNum * 60}, 100%, 50%)`);

        turtleList.push(tls);
    }

    // Start the animation.
    let iterations = 0;

    const currentInterval = setInterval(() => {

        for (let i = 0; i < turtleCount; i++) {
            turtleList[i].forward(1).right(1);
        }

        iterations++;

        if (iterations >= sections) {
            clearInterval(currentInterval);

            if (interval === currentInterval) {
                interval = null;
            }
        }

    }, time);

    interval = currentInterval;
}

// Only execute when the button is pressed.
runCircles6.addEventListener("click", startCircles6Showcase);