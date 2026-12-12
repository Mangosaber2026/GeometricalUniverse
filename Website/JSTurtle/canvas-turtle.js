// @ts-check

import * as jsuf from "#jsuf";
import { TurtleGeometry } from "./turtle-geometry.js";

/**
 * @typedef {() => void | Promise<void>} TurtleCommand
 */

export class CanvasTurtle {

    /** @type {CanvasRenderingContext2D} */
    #context;

    #angle = 0.0;
    #xCoor = 0.0;
    #yCoor = 0.0;
    #originX = 0.0;
    #originY = 0.0;
    #penColor = "black";

    #geometry = new TurtleGeometry();

    /** @type {TurtleCommand[]} */
    #commandQueue = [];

    #processingQueue = false;

    /**
     * @param {HTMLCanvasElement} canvasElement
     * @param {string} penColor
     */
    constructor(canvasElement, penColor = "black") {
        const context = canvasElement.getContext("2d");

        if (!context) {
            throw new Error(
                "Could not obtain the 2D rendering context!"
            );
        }

        if (!jsuf.isString(penColor)) {
            throw new TypeError(
                "Supplied pen color must be a valid color string!"
            );
        }

        this.#context = context;
        this.#originX = canvasElement.width / 2;
        this.#originY = canvasElement.height / 2;
        this.#penColor = penColor;
    }


    /**
     * Adds a drawing command to the queue.
     *
     * @param {TurtleCommand} command
     * @returns {this}
     */
    #enqueue(command) {
        this.#commandQueue.push(command);

        if (!this.#processingQueue) {
            this.#processingQueue = true;

            setTimeout(() => {
                void this.#processQueue();
            }, 0);
        }

        return this;
    }


    /**
     * Executes queued drawing commands in order.
     *
     * @returns {Promise<void>}
     */
    async #processQueue() {
        while (this.#commandQueue.length > 0) {
            const command = this.#commandQueue.shift();

            if (!command) {
                continue;
            }

            try {
                await command();
            } catch (error) {
                console.error(
                    "CanvasTurtle drawing command failed:",
                    error
                );
            }
        }

        this.#processingQueue = false;
    }


    /**
     * @returns {number}
     */
    getX() {
        return this.#xCoor;
    }


    /**
     * @returns {number}
     */
    getY() {
        return this.#yCoor;
    }


    /**
     * @returns {number}
     */
    getOriginX() {
        return this.#originX;
    }


    /**
     * @returns {number}
     */
    getOriginY() {
        return this.#originY;
    }


    /**
     * @returns {[number, number]}
     */
    getPos() {
        return [this.#xCoor, this.#yCoor];
    }


    /**
     * @returns {number}
     */
    getAngle() {
        return this.#angle;
    }


    /**
     * @param {string} color
     * @returns {this}
     */
    setPenColor(color) {
        if (!jsuf.isString(color)) {
            throw new TypeError(
                "Supplied color must be a string!"
            );
        }

        return this.#enqueue(() => {
            this.#penColor = color;
        });
    }


    /**
     * Generates evenly distributed colors mathematically.
     * 
     * @param {number} turtleCount 
     * @returns 
     */
    generateColors(turtleCount) {
        if (!(jsuf.isInteger(turtleCount) && jsuf.isNonNegativeNum(turtleCount))) {
            throw new TypeError(
                "Supplies tlsNum must be a non negative integer!"
            );
        }

        return Array.from(
            { length: turtleCount },
            (_, tlNum) =>
                `hsl(${tlNum * (360 / turtleCount)}, 100%, 50%)`
        );
    }


    /**
     * Performs an immediate clockwise rotation.
     *
     * @param {number} givenAngle
     */
    #rightNow(givenAngle) {
        this.#angle = this.#geometry
            .right(givenAngle)
            .getAngle();
    }


    /**
     * Performs an immediate counterclockwise rotation.
     *
     * @param {number} givenAngle
     */
    #leftNow(givenAngle) {
        this.#angle = this.#geometry
            .left(givenAngle)
            .getAngle();
    }


    /**
     * @param {number} givenAngle
     * @returns {this}
     */
    right(givenAngle) {
        if (!Number.isFinite(givenAngle)) {
            throw new TypeError(
                "Supplied angle must be a finite number!"
            );
        }

        return this.#enqueue(() => {
            this.#rightNow(givenAngle);
        });
    }


    /**
     * @param {number} givenAngle
     * @returns {this}
     */
    left(givenAngle) {
        if (!Number.isFinite(givenAngle)) {
            throw new TypeError(
                "Supplied angle must be a finite number!"
            );
        }

        return this.#enqueue(() => {
            this.#leftNow(givenAngle);
        });
    }


    /**
     * Draws a line to the supplied coordinates.
     *
     * @param {number} newX
     * @param {number} newY
     * @param {number} [newAngle]
     */
    #drawToNow(
        newX,
        newY,
        newAngle = this.#geometry.getAngle()
    ) {
        const startX = this.#xCoor;
        const startY = this.#yCoor;

        this.#context.beginPath();

        this.#context.moveTo(
            this.#originX + startX,
            this.#originY - startY
        );

        this.#context.lineTo(
            this.#originX + newX,
            this.#originY - newY
        );

        this.#context.strokeStyle = this.#penColor;

        this.#context.stroke();

        this.#xCoor = newX;
        this.#yCoor = newY;
        this.#angle = newAngle;
    }


    /**
     * Performs an immediate forward movement and draws it.
     *
     * @param {number} distance
     */
    #forwardNow(distance) {
        this.#geometry.forward(distance);

        const [newX, newY] = this.#geometry.getPos();

        this.#drawToNow(newX, newY);
    }


    /**
     * @param {number} distance
     * @returns {this}
     */
    forward(distance) {
        if (!Number.isFinite(distance)) {
            throw new TypeError(
                "Supplied distance must be a finite number!"
            );
        }

        return this.#enqueue(() => {
            this.#forwardNow(distance);
        });
    }


    /**
     * @param {number} distance
     * @returns {this}
     */
    backward(distance) {
        if (!Number.isFinite(distance)) {
            throw new TypeError(
                "Supplied distance must be a finite number!"
            );
        }

        return this.forward(-distance);
    }


    /**
     * @typedef {object} CircleOptions
     * @property {number} [radius=100]
     * @property {number} [angle=360]
     * @property {number} [sections=360]
     * @property {boolean} [clockwise=true]
     * @property {number} [time=0] Total drawing duration in milliseconds.
     */


    /**
     * Draws a circle or circular arc.
     *
     * @param {CircleOptions} [options={}]
     * @returns {this}
     */
    circle(options = {}) {
        const {
            radius = 100,
            angle = 360,
            sections = 360,
            clockwise = true,
            time = 0,
        } = options;

        if (!jsuf.isNonNegativeNum(radius)) {
            throw new TypeError(
                "Supplied radius must be a non negative number!"
            );
        }

        if (!jsuf.isNonNegativeNum(angle)) {
            throw new TypeError(
                "Supplied circle angle must be a non negative number!"
            );
        }

        if (!(jsuf.isInteger(sections) && sections >= 3)) {
            throw new RangeError(
                "Supplied sections must be an integer greater than or equal to 3!"
            );
        }

        if (!jsuf.isBoolean(clockwise)) {
            throw new TypeError(
                "Supplied clockwise value must be a boolean value!"
            );
        }

        if (!jsuf.isNonNegativeNum(time)) {
            throw new TypeError(
                "Supplied time must be a non negative number!"
            );
        }

        const interval = time / sections;

        return this.#enqueue(() => {

            const generator = this.#geometry.circle({
                radius,
                angle,
                sections,
                clockwise,
            });

            // Synchronous drawing when no duration is supplied.
            if (time === 0) {

                for (const position of generator) {
                    this.#drawToNow(
                        position.x,
                        position.y,
                        position.angle
                    );
                }

                return;
            }

            // Animated drawing when a duration is supplied.
            return new Promise((resolve, reject) => {
                let iterations = 0;

                const timer = setInterval(() => {
                    try {
                        const result = generator.next();

                        if (result.done) {
                            clearInterval(timer);
                            resolve();
                            return;
                        }

                        const { x, y, angle } = result.value;

                        this.#drawToNow(x, y, angle);

                        iterations++;

                        if (iterations >= sections) {
                            clearInterval(timer);
                            resolve();
                        }

                    } catch (error) {
                        clearInterval(timer);
                        reject(error);
                    }
                }, interval);
            });
        });
    }
}