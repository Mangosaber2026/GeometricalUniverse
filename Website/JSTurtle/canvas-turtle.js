// @ts-check

import * as jsuf from "#jsuf";
import { KTTurtleEngine } from
    "../kotlin/build/js/packages/GeometricalUniverse/kotlin/GeometricalUniverse.mjs";

import * as ktgu from 
    "../kotlin/build/js/packages/GeometricalUniverse/kotlin/GeometricalUniverse.mjs";


/**
 * Handles the individual rendering operations of a turtle.
 *
 * Each instance maintains its own coordinates, orientation,
 * pen state, colour and optional filling path.
 */
class TurtleRenderer {

    /** @type {CanvasRenderingContext2D} */
    #context;

    #originX;
    #originY;

    #startX;
    #startY;

    #penColor;

    /** @type {AdvancedTurtleReturn} */
    #state;

    /** @type {Path2D | null} */
    #fillPath = null;

    #hasPositions = false;


    /**
     * Creates an independent turtle renderer.
     *
     * @param {CanvasRenderingContext2D} context
     * @param {number} originX
     * @param {number} originY
     * @param {AdvancedTurtleReturn} initialState
     * @param {string} penColor
     * @param {boolean} fill
     */
    constructor(
        context,
        originX,
        originY,
        initialState,
        penColor,
        fill
    ) {

        this.#context = context;

        this.#originX = originX;
        this.#originY = originY;

        this.#startX = initialState.x;
        this.#startY = initialState.y;

        this.#penColor = penColor;

        this.#state = { ...initialState };


        // Initialize an independent filling path.
        if (fill) {

            this.#fillPath = new Path2D();

            this.#fillPath.moveTo(
                this.#originX + this.#startX,
                this.#originY - this.#startY
            );
        }
    }


    /**
     * Retrieves the current state of this renderer.
     *
     * @returns {AdvancedTurtleReturn}
     */
    getState() {
        return { ...this.#state };
    }


    /**
     * Draws a movement to the supplied turtle state.
     *
     * The previous pen state determines whether the movement
     * produces a visible line.
     *
     * @param {AdvancedTurtleReturn} nextState
     * @returns {this}
     */
    drawTo(nextState) {

        const previousState = this.#state;

        const previousX = this.#originX + previousState.x;
        const previousY = this.#originY - previousState.y;

        const nextX = this.#originX + nextState.x;
        const nextY = this.#originY - nextState.y;


        // Register the movement in the filling path.
        if (this.#fillPath) {

            if (previousState.penDown) {
                this.#fillPath.lineTo(nextX, nextY);
            } else {
                this.#fillPath.moveTo(nextX, nextY);
            }
        }


        // Draw the movement on the shared Canvas.
        this.#context.beginPath();

        this.#context.moveTo(previousX, previousY);

        if (previousState.penDown) {
            this.#context.lineTo(nextX, nextY);
        } else {
            this.#context.moveTo(nextX, nextY);
        }

        this.#context.strokeStyle = this.#penColor;

        this.#context.stroke();


        // Store the new turtle state.
        this.#state = { ...nextState };

        this.#hasPositions = true;

        return this;
    }


    /**
     * Completes and fills this turtle's individual path.
     *
     * @returns {this}
     */
    finishFill() {

        if (!this.#fillPath || !this.#hasPositions) {
            return this;
        }


        // Close and fill the path.
        this.#fillPath.closePath();

        this.#context.fillStyle = this.#penColor;

        this.#context.fill(this.#fillPath);


        // Draw the visible closing line without changing
        // the turtle's final position.
        const currentX = this.#originX + this.#state.x;
        const currentY = this.#originY - this.#state.y;

        this.#context.beginPath();

        this.#context.moveTo(currentX, currentY);

        if (this.#state.penDown) {

            this.#context.lineTo(
                this.#originX + this.#startX,
                this.#originY - this.#startY
            );

        } else {

            this.#context.moveTo(
                this.#originX + this.#startX,
                this.#originY - this.#startY
            );
        }

        this.#context.strokeStyle = this.#penColor;

        this.#context.stroke();

        return this;
    }
}


/**
 * Creates independent turtle renderers.
 *
 * @param {CanvasRenderingContext2D} context
 * @param {string[]} colors
 * @param {number} turtleCount
 * @param {number} originX
 * @param {number} originY
 * @param {AdvancedTurtleReturn} initialState
 * @param {boolean} fill
 * @returns {TurtleRenderer[]}
 */
function turtleFactory(
    context,
    colors,
    turtleCount,
    originX,
    originY,
    initialState,
    fill
) {

    return Array.from(
        { length: turtleCount },

        (_, turtleNum) => {

            const penColor = colors[
                turtleNum % colors.length
            ];

            return new TurtleRenderer(
                context,
                originX,
                originY,
                initialState,
                penColor,
                fill
            );
        }
    );
}


/** 
 * @import { 
 * CanvasCircleOptions,
 * CanvasRectangleOptions,
 * CanvasSquareOptions,
 * CanvasPolygonOptions,
 * CanvasTriangleOptions,
 * } from "./canvas-turtle.js";
 */

/**
 * @import {
 * AdvancedTurtleReturn,
 * } from "./turtle-engine.js";
 */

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

    #geometry = new ktgu.KTTurtleEngine;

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
     * Executes a callback after all previously queued operations finish.
     *
     * @param {TurtleCommand} callback
     * @returns {this}
     */
    afterQueue(callback) {
        return this.#enqueue(callback);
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
     * @param {Generator<{ x: number, y: number, angle: number }, KTTurtleEngine, unknown>} generator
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


    /**
     * Draws coordinates supplied by a geometry generator.
     *
     * @template TFrame
     * @template TReturn
     *
     * @param {Generator<TFrame, TReturn, unknown>} generator
     * @param {(frame: TFrame) => AdvancedTurtleReturn[]} getTurtleStates
     * @param {number} time
     * @param {number} totalFrames
     * @param {boolean} [fill=false]
     * @param {string | string[]} [colors]
     *
     * @returns {this}
     */
    #renderGenerator(
        generator,
        getTurtleStates,
        time,
        totalFrames,
        fill = false,
        colors
    ) {

        jsuf.validateBoolean(fill, "fill");


        // Normalize and validate the supplied colours.
        /** @type {string[] | undefined} */
        let colorPalette;

        if (colors !== undefined) {

            colorPalette = Array.isArray(colors)
                ? colors
                : [colors];

            if (colorPalette.length === 0) {
                throw new RangeError(
                    "At least one pen color must be supplied!"
                );
            }

            colorPalette.forEach((color, index) => {
                jsuf.validateString(color, `colors[${index}]`);
            });
        }


        return this.#enqueue(() => {

            // The renderers are created lazily after receiving
            // the first frame from the mathematical generator.

            /** @type {TurtleRenderer[] | null} */
            let renderers = null;

            /** @type {number | null} */
            let turtleCount = null;


            /**
             * Synchronizes CanvasTurtle's own state with the
             * primary renderer.
             */
            const synchronizePrimaryState = () => {

                if (!renderers || renderers.length === 0) {
                    return;
                }

                const primary = renderers[0].getState();

                this.#xCoor = primary.x;
                this.#yCoor = primary.y;
                this.#angle = primary.angle;
                this.#penDown = primary.penDown;
            };


            /**
             * Receives one frame and distributes its states
             * to their corresponding rendering instances.
             *
             * @param {TFrame} frame
             */
            const drawFrame = (frame) => {

                const states = getTurtleStates(frame);


                if (states.length === 0) {
                    throw new RangeError(
                        "A generated frame must contain at least one turtle state!"
                    );
                }


                // Create the rendering instances only once.
                if (renderers === null) {

                    turtleCount = states.length;


                    // Determine which colours to use.
                    const selectedColors = colorPalette
                        ?? this.generateColors(turtleCount);


                    // Capture the initial CanvasTurtle state.
                    const initialState = {
                        x: this.#xCoor,
                        y: this.#yCoor,
                        angle: this.#angle,
                        penDown: this.#penDown
                    };


                    // Create one renderer for every mathematical turtle.
                    renderers = turtleFactory(
                        this.#context,
                        selectedColors,
                        turtleCount,
                        this.#originX,
                        this.#originY,
                        initialState,
                        fill
                    );
                }


                // Every subsequent frame must contain the same
                // number of turtle states.
                if (states.length !== turtleCount) {
                    throw new RangeError(
                        "The number of turtle states changed between generated frames!"
                    );
                }


                // Distribute each mathematical state to its renderer.
                for (
                    let turtleNum = 0;
                    turtleNum < turtleCount;
                    turtleNum++
                ) {

                    renderers[turtleNum].drawTo(
                        states[turtleNum]
                    );
                }


                // Keep CanvasTurtle synchronized with turtle 1.
                synchronizePrimaryState();
            };


            /**
             * Completes all individual rendering operations.
             */
            const finishRendering = () => {

                if (!renderers) {
                    return;
                }

                if (fill) {

                    for (const renderer of renderers) {
                        renderer.finishFill();
                    }
                }

                synchronizePrimaryState();
            };


            // -------------------------------------------------
            // SYNCHRONOUS EXECUTION
            // -------------------------------------------------

            if (time === 0) {

                let iterations = 0;

                for (const frame of generator) {

                    if (iterations >= totalFrames) {
                        throw new RangeError(
                            "Generator yielded more frames than expected!"
                        );
                    }

                    drawFrame(frame);

                    iterations++;
                }


                if (iterations !== totalFrames) {
                    throw new RangeError(
                        "Generator yielded an unexpected number of frames!"
                    );
                }


                finishRendering();

                return;
            }


            // -------------------------------------------------
            // EMPTY GENERATOR
            // -------------------------------------------------

            if (totalFrames === 0) {

                const result = generator.next();

                if (!result.done) {
                    throw new RangeError(
                        "Generator yielded more frames than expected!"
                    );
                }

                return;
            }


            // -------------------------------------------------
            // ANIMATED EXECUTION
            // -------------------------------------------------

            const interval = time / totalFrames;


            return new Promise((resolve, reject) => {

                let iterations = 0;

                const timer = setInterval(() => {

                    try {

                        const result = generator.next();


                        if (result.done) {

                            clearInterval(timer);

                            if (iterations !== totalFrames) {
                                reject(new RangeError(
                                    "Generator yielded an unexpected number of frames!"
                                ));

                                return;
                            }

                            finishRendering();

                            resolve();

                            return;
                        }


                        // Prevent excess frames.
                        if (iterations >= totalFrames) {

                            clearInterval(timer);

                            reject(new RangeError(
                                "Generator yielded more frames than expected!"
                            ));

                            return;
                        }


                        // Distribute the current frame to the renderers.
                        drawFrame(result.value);

                        iterations++;


                        // Check whether the generator has completed.
                        if (iterations === totalFrames) {

                            const finalResult = generator.next();

                            if (!finalResult.done) {

                                clearInterval(timer);

                                reject(new RangeError(
                                    "Generator yielded more frames than expected!"
                                ));

                                return;
                            }


                            clearInterval(timer);

                            finishRendering();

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
     * Draws a circle or circular arc.
     *
     * @param {CanvasCircleOptions} [options={}]
     * @returns {this}
     */
    circle(options = new ktgu.CanvasCircleOptions) {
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

        const geometryOptions = new ktgu.CircleOptions(
            radius,
            angle,
            sections,
            clockwise
        )

        return this.#drawGenerator(
            this.#geometry.circle(geometryOptions),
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
    rectangle(options = new ktgu.CanvasRectangleOptions) {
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

        const geometryOptions = new ktgu.RectangleOptions(
            width,
            height,
            sections,
            clockwise
        )

        return this.#drawGenerator(
            this.#geometry.rectangle(geometryOptions),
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
    square(options = new ktgu.CanvasSquareOptions) {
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

        const geometryOptions = new ktgu.RectangleOptions(
            side,
            side,
            sections,
            clockwise
        )

        return this.#drawGenerator(
            this.#geometry.rectangle(geometryOptions),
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
    polygon(options = new ktgu.CanvasPolygonOptions) {
        const {
            sideNum = 6,
            length = 100,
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
        jsuf.validateFiniteNum(length, "side length");
        jsuf.validatePositiveInteger(sections, "sections");
        jsuf.validateBoolean(clockwise, "clockwise value");
        jsuf.validateNonNegativeNum(time, "delay time");
        jsuf.validateBoolean(fill, "fill option");

        const geometryOptions = new ktgu.PolygonOptions(
            sideNum,
            length,
            sections,
            clockwise
        )


        return this.#drawGenerator(
            this.#geometry.polygon(geometryOptions),
            time,
            sections * sideNum,
            fill
        );
    }


    /**
     * Draws an arbitrary triangle.
     * 
     * @param {CanvasTriangleOptions} options 
     */
    triangle(options = new ktgu.CanvasTriangleOptions) {
        const {
            sideA = 100,
            sideB = 100,
            sideC = 100,
            sections = 100,
            clockwise = true,
            time = 0,
            fill = false
        } = options;

        jsuf.validatePositiveNum(sideA, "side A length");
        jsuf.validatePositiveNum(sideB, "side B length");
        jsuf.validatePositiveNum(sideC, "side C length");
        jsuf.validatePositiveInteger(sections, "sections");
        jsuf.validateBoolean(clockwise, "clockwise value");
        jsuf.validatePositiveNum(time, "time");
        jsuf.validateBoolean(fill, "fill option");

        const geometryOptions = new ktgu.TriangleOptions(
            sideA,
            sideB,
            sideC,
            sections,
            clockwise
        )

        return this.#drawGenerator(
            this.#geometry.triangle(geometryOptions),
            time,
            sections * 3,
            fill
        );
    }


    /**
     * Draws six circles simultaneously.
     *
     * @param {{
     *     radius?: number,
     *     sections?: number,
     *     clockwise?: boolean,
     *     time?: number,
     *     fill?: boolean,
     *     colors?: string | string[]
     * }} [options={}]
     *
     * @returns {this}
     */
    circles6({
        radius = 100,
        sections = 100,
        clockwise = true,
        time = 10,
        fill = false,
        colors
    } = {}) {

        jsuf.validatePositiveNum(radius, "radius");

        if (!(jsuf.isInteger(sections) && sections >= 3)) {
            throw new jsuf.ConstraintError(
                "Sections must be an integer greater than or equal to 3!"
            );
        }
        
        jsuf.validateBoolean(clockwise)
        jsuf.validateNonNegativeNum(time, "time");
        jsuf.validateBoolean(fill, "fill");

        const geometryOptions = new ktgu.Circles6Options(
            radius,
            sections,
            clockwise
        )

        return this.#renderGenerator(

            this.#geometry.circles6(geometryOptions),

            frame => [
                frame.turtle1,
                frame.turtle2,
                frame.turtle3,
                frame.turtle4,
                frame.turtle5,
                frame.turtle6
            ],

            time,
            sections,
            fill,
            colors
        );
    }
}