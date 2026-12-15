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

        jsuf.validateString(penColor, "penColor");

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
     * @returns {string}
     */
    getPenColor() {
        return this.#penColor;
    }


    /**
     * @param {number} coor 
     * @returns {this}
     */
    setX(coor) {
        jsuf.validateFiniteNum(coor, "x coordinate");

        this.#geometry.setX(coor);
        this.#xCoor = coor;

        return this;
    }


    /**
     * @param {number} coor
     * @returns {this}
     */
    setY(coor) {
        jsuf.validateFiniteNum(coor, "y coordinate");

        this.#geometry.setY(coor);
        this.#yCoor = coor;

        return this;
    }


    /**
     * @param {number} coor
     * @returns {this}
     */
    setOriginX(coor) {
        jsuf.validateFiniteNum(coor, "origin x coordinate");

        this.#originX = coor;

        return this;
    }


    /**
     * @param {number} coor 
     * @returns {this}
     */
    setOriginY(coor) {
        jsuf.validateFiniteNum(coor, "origin y coordinate");

        this.#originY = coor;

        return this;
    }


    /**
     * @param {number} coorX
     * @param {number} coorY
     */
    setPos(coorX, coorY) {
        jsuf.validateFiniteNum(coorX, "x coordinate");
        jsuf.validateFiniteNum(coorY, "y coordinate");

        [this.#xCoor, this.#yCoor] = [coorX, coorY];

        return this;
    }


    /**
     * @param {string} color
     * @returns {this}
     */
    setPenColor(color) {
        jsuf.validateString(color, "color");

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
        jsuf.validateNonNegativeInteger(turtleCount, "turtleCount");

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
        jsuf.validateFiniteNum(givenAngle, "angle");

        return this.#enqueue(() => {
            this.#rightNow(givenAngle);
        });
    }


    /**
     * @param {number} givenAngle
     * @returns {this}
     */
    left(givenAngle) {
        jsuf.validateFiniteNum(givenAngle, "angle");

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
        jsuf.validateFiniteNum(distance, "distance");

        return this.#enqueue(() => {
            this.#forwardNow(distance);
        });
    }


    /**
     * @param {number} distance
     * @returns {this}
     */
    backward(distance) {
        jsuf.validateFiniteNum(distance, "distance");

        return this.forward(-distance);
    }


    /**
     * Draws coordinates supplied by a geometry generator.
     *
     * @param {Generator<{ x: number, y: number, angle: number }, void, unknown>} generator
     * @param {number} time
     * @param {number} totalPositions
     */
    #drawGenerator(generator, time, totalPositions) {
        return this.#enqueue(() => {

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

            // Nothing to animate if there are no positions.
            if (totalPositions === 0) {
                return;
            }

            // Calculate the interval between consecutive positions.
            const interval = time / totalPositions;

            // Animated drawing when a duration is supplied.
            return new Promise((resolve, reject) => {
                let iterations = 0;

                const timer = setInterval(() => {
                    try {
                        const result = generator.next();

                        if (result.done) {
                            clearInterval(timer);

                            if (iterations !== totalPositions) {
                                reject(new RangeError(
                                    "Generator yielded an unexpected number of positions!"
                                ));
                                return;
                            }

                            resolve();
                            return;
                        }

                        // Prevent drawing more positions than expected.
                        if (iterations >= totalPositions) {
                            clearInterval(timer);
                            reject(new RangeError(
                                "Generator yielded more positions than expected!"
                            ));
                            return;
                        }

                        const { x, y, angle } = result.value;

                        this.#drawToNow(x, y, angle);

                        iterations++;

                        // Check whether the generator has finished immediately
                        // after drawing its final expected position.
                        if (iterations === totalPositions) {
                            const finalResult = generator.next();

                            if (!finalResult.done) {
                                clearInterval(timer);
                                reject(new RangeError(
                                    "Generator yielded more positions than expected!"
                                ));
                                return;
                            }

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

        jsuf.validateNonNegativeNum(radius, "radius");
        jsuf.validateNonNegativeNum(angle, "angle");

        if (!(jsuf.isInteger(sections) && sections >= 3)) {
            throw new jsuf.ConstraintError(
                "Supplied sections must be an integer greater than or equal to 3!"
            );
        }

        jsuf.validateBoolean(clockwise, "clockwise value");
        jsuf.validateNonNegativeNum(time, "time");

        return this.#drawGenerator(
            this.#geometry.circle({
                radius,
                angle,
                sections,
                clockwise
            }),
            time,
            sections
        );
    }


    /**
     * @typedef {object} RectangleOptions
     * @property {number} [width=100]
     * @property {number} [height=50]
     * @property {number} [sections=100]
     * @property {boolean} [clockwise=true]
     * @property {number} [time=0] Total drawing duration in milliseconds.
     */


    /**
     * Draws a rectangle
     * 
     * @param {RectangleOptions} [options={}] 
     * @returns {this}
     */
    rectangle(options = {}) {
        const {
            width = 100,
            height = 50,
            sections = 100,
            clockwise = true,
            time = 0
        } = options;

        jsuf.validateNonNegativeNum(width, "width");
        jsuf.validateNonNegativeNum(height, "height");
        jsuf.validatePositiveInteger(sections, "sections");
        jsuf.validateBoolean(clockwise, "clockwise value");
        jsuf.validateNonNegativeNum(time, "time");

        return this.#drawGenerator(
            this.#geometry.rectangle({
                width,
                height,
                sections,
                clockwise
            }),
            time,
            sections * 4
        );
    }


    /**
     * @typedef {object} SquareOptions
     * @property {number} [sideLength=100]
     * @property {number} [sections=100]
     * @property {boolean} [clockwise=true]
     * @property {number} [time=0] Total drawing duration in milliseconds.
     */


    /**
     * Draws a square.
     * 
     * @param {SquareOptions} options 
     */
    square(options = {}) {
        const {
            sideLength = 100,
            sections = 100,
            clockwise = true,
            time = 0
        } = options;

        jsuf.validateNonNegativeNum(sideLength, "side length");
        jsuf.validatePositiveInteger(sections, "sections");
        jsuf.validateBoolean(clockwise, "clockwise value");
        jsuf.validateNonNegativeNum(time, "time");

        return this.#drawGenerator(
            this.#geometry.rectangle({
                width: sideLength,
                height: sideLength,
                sections,
                clockwise
            }),
            time,
            sections * 4
        );
    }
}