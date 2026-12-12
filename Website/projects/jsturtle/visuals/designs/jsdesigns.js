// @ts-check

import * as jsuf from "#jsuf";
import * as turtle from "#jsturtle";

export class JSDesigns {

    /** @type {HTMLCanvasElement} */
    #canvas;

    /** @type {ReturnType<typeof setInterval> | null} */
    #interval = null;

    #tls;


    /**
     * @param {HTMLCanvasElement} canvas
     */
    constructor(canvas) {
        if (!(canvas instanceof HTMLCanvasElement)) {
            throw new TypeError(
                "Supplied canvas must be an HTMLCanvasElement!"
            );
        }

        this.#canvas = canvas;
        this.#tls = new turtle.CanvasTurtle(canvas);
    }


    /**
     * @typedef {object} Circles6Options
     * @property {number} [radius=360]
     * @property {number} [sections=720]
     * @property {number} [stepDelay=25]
     */


    /**
     * Draws the circles6 design.
     *
     * @param {Circles6Options} [options={}]
     * @returns {this}
     */
    circles6(options = {}) {
        const {
            radius = 360,
            sections = 720,
            stepDelay = 25,
        } = options;

        if (!jsuf.isNonNegativeNum(radius)) {
            throw new TypeError(
                "Supplied radius must be a non negative number!"
            );
        }

        if (!(jsuf.isInteger(sections) && sections >= 3)) {
            throw new RangeError(
                "Supplied sections must be an integer greater than or equal to 3!"
            );
        }

        if (!jsuf.isNonNegativeNum(stepDelay)) {
            throw new TypeError(
                "Supplied step delay must be a non negative number!"
            );
        }


        this.stopDrawing();


        const ctx = this.#canvas.getContext("2d");

        if (!ctx) {
            throw new TypeError(
                "2D context could not be retrieved!"
            );
        }

        ctx.clearRect(
            0,
            0,
            this.#canvas.width,
            this.#canvas.height
        );


        const turtleCount = 6;

        const colors = this.#tls.generateColors(turtleCount);

        const tlsList = turtle.turtleFactory(
            this.#canvas,
            colors,
            turtleCount
        );

        const turnAngle = 360 / sections;

        const forwardDistance =
            2 * radius * Math.sin(Math.PI / sections);


        tlsList.forEach((tls, tlNum) => {
            tls.left(tlNum * (360 / tlsList.length));
        });


        let iterations = 0;

        const currentInterval = setInterval(() => {

            for (const tls of tlsList) {
                tls.forward(forwardDistance).right(turnAngle);
            }

            iterations++;

            if (iterations >= sections) {
                clearInterval(currentInterval);

                if (this.#interval === currentInterval) {
                    this.#interval = null;
                }
            }

        }, stepDelay);

        this.#interval = currentInterval;

        return this;
    }


    /**
     * Stops the current circles6 animation.
     *
     * @returns {this}
     */
    stopDrawing() {
        if (this.#interval !== null) {
            clearInterval(this.#interval);
            this.#interval = null;
        }

        return this;
    }


    /**
     * Draws a spiral in 2 opposing directions.
     * 
     * @param {number} iterations 
     * @param {number} stepDelay 
     */
    duoSpiral(iterations, stepDelay = 25) {
        if (!jsuf.isNonNegativeNum(stepDelay)) {
            throw new TypeError(
                "Supplied step delay must be a non negative number!"
            );
        }

        this.stopDrawing();

        const ctx = this.#canvas.getContext("2d");

        if (!ctx) {
            throw new TypeError(
                "2D context could not be retrieved!"
            );
        }

        ctx.clearRect(
            0,
            0,
            this.#canvas.width,
            this.#canvas.height
        );

        const turtleCount = 2;

        const colors = ["blue", "green"];

        const tlsList = turtle.turtleFactory(
            this.#canvas,
            colors,
            turtleCount
        );

        let distance = 0;

        const currentInterval = setInterval(() => {
            for (const [index, tls] of tlsList.entries()) {
                tls.forward(distance).right(91 * (-1) ** index);
            }

            distance++;

            if (distance > iterations) {
                clearInterval(currentInterval);

                if (this.#interval === currentInterval) {
                    this.#interval = null;
                }
            }
        }, stepDelay);

        this.#interval = currentInterval;

        return this;
    }
}