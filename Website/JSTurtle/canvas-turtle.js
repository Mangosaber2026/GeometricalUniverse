// @ts-check

import * as jsuf from "#jsuf";
import { TurtleGeometryEngine } from "./turtle-geometry.js";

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
    #penDown = true;

    #geometry = new TurtleGeometryEngine();

    /** @type {TurtleCommand[]} */
    #commandQueue = [];

    #processingQueue = false;


    /**
     * @param {HTMLCanvasElement} canvasElement
     * @returns {CanvasRenderingContext2D}
     */
    createContext2D(canvasElement) {
        const context = canvasElement.getContext("2d");

        if (context === null) {
            throw new Error(
                "Could not obtain the 2D rendering context!"
            );
        }

        return context;
    }


    /**
     * @param {HTMLCanvasElement} canvasElement
     * @param {string} penColor
     */
    constructor(canvasElement, penColor = "black") {
        const context = this.createContext2D(canvasElement);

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
     * @returns  {boolean}
     */
    getPenState() {
        return this.#penDown;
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
     * @param {string} choice 
     */
    setPenState(choice) {
        jsuf.validateString(choice, "choice value");

        const text = choice.toLowerCase();

        if (!["up", "down"].includes(text)) {
            throw new TypeError(
                "Supplied value for 'choice' must be a string with either the text 'up' or 'down'!"
            );
        }

        return this.#enqueue(() => {
            this.#penDown = text === "down";
        });
    }


    /**
     * @returns {this}
     */
    penUp() { return this.setPenState("up") }


    /**
     * @returns {this}
     */
    penDown() { return this.setPenState("down") }


    /**
     * Generates evenly distributed colors mathematically.
     *
     * @param {number} turtleCount
     * @returns {string[]}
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
     * Registers coordinates to a drawing path.
     *
     * @param {CanvasRenderingContext2D | Path2D} path
     * @param {number} newX
     * @param {number} newY
     * @returns {this}
     */
    #registerToPath(path, newX, newY) {
        jsuf.validateFiniteNum(newX, "new x coordinate");
        jsuf.validateFiniteNum(newY, "new y coordinate");

        this.#penDown
        ? path.lineTo(
            this.#originX + newX,
            this.#originY - newY
        )
        : path.moveTo(
            this.#originX + newX,
            this.#originY - newY
        );

        return this;
    }


    /**
     * Draws the closing line of a filled path without changing
     * the turtle's final position.
     *
     * @param {number} startX
     * @param {number} startY
     */
    #drawClosingLineNow(startX, startY) {

        if (
            this.#xCoor === startX &&
            this.#yCoor === startY
        ) {
            return;
        }

        this.#context.beginPath();

        this.#context.moveTo(
            this.#originX + this.#xCoor,
            this.#originY - this.#yCoor
        );

        this.#registerToPath(
            this.#context,
            startX,
            startY
        );

        this.#context.strokeStyle = this.#penColor;

        this.#context.stroke();
    }


    /**
     * Draws a line to the supplied coordinates.
     *
     * @param {number} newX
     * @param {number} newY
     * @param {number} [newAngle]
     * @returns {this}
     */
    #drawToNow(
        newX,
        newY,
        newAngle = this.#geometry.getAngle()
    ) {

        this.#context.beginPath();

        this.#context.moveTo(
            this.#originX + this.#xCoor,
            this.#originY - this.#yCoor
        );

        this.#registerToPath(this.#context, newX, newY);

        this.#context.strokeStyle = this.#penColor;

        this.#context.stroke();

        this.#xCoor = newX;
        this.#yCoor = newY;
        this.#angle = newAngle;

        return this;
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
     * @param {boolean} [fill=false]
     */
    #drawGenerator(generator, time, totalPositions, fill = false) {

        jsuf.validateBoolean(fill, "fill");

        return this.#enqueue(() => {

            // The starting position must be captured when this
            // command actually reaches the front of the queue.
            const startX = this.#xCoor;
            const startY = this.#yCoor;

            // Create a separate path only when filling is enabled.
            const fillPath = fill ? new Path2D() : null;

            if (fillPath) {
                fillPath.moveTo(
                    this.#originX + startX,
                    this.#originY - startY
                );
            }

            let hasPositions = false;

            /**
             * Registers and draws one generated position.
             *
             * @param {{ x: number, y: number, angle: number }} position
             */
            const drawPosition = (position) => {

                if (fillPath) {
                    this.#registerToPath(
                        fillPath,
                        position.x,
                        position.y
                    );
                }

                this.#drawToNow(
                    position.x,
                    position.y,
                    position.angle
                );

                hasPositions = true;
            };


            // Completes the filled path after all positions
            // have been consumed from the generator.
            const finishFill = () => {

                if (!fillPath || !hasPositions) {
                    return;
                }

                fillPath.closePath();

                this.#context.fillStyle = this.#penColor;

                this.#context.fill(fillPath);

                this.#drawClosingLineNow(startX, startY);
            };


            // Synchronous drawing when no duration is supplied.
            if (time === 0) {

                for (const position of generator) {
                    drawPosition(position);
                }

                finishFill();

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

                            finishFill();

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


                        drawPosition(result.value);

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

                            finishFill();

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


    /** @import { 
     * CanvasCircleOptions,
     * CanvasRectangleOptions,
     * CanvasSquareOptions,
     * CanvasPolygonOptions,
     * } from "./canvas-turtle.js"; */


    /**
     * Draws a circle or circular arc.
     *
     * @param {CanvasCircleOptions} [options={}]
     * @returns {this}
     */
    circle(options = {}) {
        const {
            radius = 100,
            angle = 360,
            sections = 360,
            clockwise = true,
            time = 0,
            fill = false,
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
            sections,
            fill
        );
    }


    /**
     * Draws a rectangle.
     *
     * @param {CanvasRectangleOptions} [options={}]
     * @returns {this}
     */
    rectangle(options = {}) {
        const {
            width = 100,
            height = 50,
            sections = 100,
            clockwise = true,
            time = 0,
            fill = false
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
            sections * 4,
            fill
        );
    }


    /**
     * Draws a square.
     *
     * @param {CanvasSquareOptions} [options={}]
     * @returns {this}
     */
    square(options = {}) {
        const {
            side = 100,
            sections = 100,
            clockwise = true,
            time = 0,
            fill = false
        } = options;

        jsuf.validateNonNegativeNum(side, "side length");
        jsuf.validatePositiveInteger(sections, "sections");
        jsuf.validateBoolean(clockwise, "clockwise value");
        jsuf.validateNonNegativeNum(time, "time");

        return this.#drawGenerator(
            this.#geometry.rectangle({
                width: side,
                height: side,
                sections,
                clockwise
            }),
            time,
            sections * 4,
            fill
        );
    }


    /**
     * Draws a polygon.
     * 
     * @param {CanvasPolygonOptions} options
     */
    polygon(options = {}) {
        const {
            sideNum = 6,
            sideLength = 100,
            sections = 100,
            clockwise = true,
            time = 0,
            fill = false
        } = options;

        if (!(jsuf.isInteger(sideNum) && sideNum >= 3)) {
            throw new jsuf.ConstraintError(
                "Supplied sides number must be an integer greater or equal to 3!"
            );
        }
        jsuf.validateFiniteNum(sideLength, "side length");
        jsuf.validatePositiveInteger(sections, "sections");
        jsuf.validateBoolean(clockwise, "clockwise value");
        jsuf.validateNonNegativeNum(time, "delay time");
        jsuf.validateBoolean(fill, "fill option");

        return this.#drawGenerator(
            this.#geometry.polygon({
                sideNum,
                sideLength,
                sections,
                clockwise
            }),
            time,
            sections * sideNum,
            fill
        );
    }
}