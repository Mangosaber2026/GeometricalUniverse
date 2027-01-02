// @ts-check

import * as jsuf from "#jsuf";
import * as turtle from "#jsturtle";
import * as ktgu from "../../../../kotlin/build/js/packages/GeometricalUniverse/kotlin/GeometricalUniverse.mjs";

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
     * Stops the current drawing animation.
     *
     * @returns {this}
     */
    stopDrawing() {
        if (this.#interval !== null) {
            clearInterval(this.#interval);
            this.#interval = null;
        }

        const ctx = this.#tls.createContext2D(this.#canvas);

        ctx.clearRect(
            0,
            0,
            this.#canvas.width,
            this.#canvas.height
        );

        return this;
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

        jsuf.validateNonNegativeNum(radius, "radius");

        if (!(jsuf.isInteger(sections) && sections >= 3)) {
            throw new RangeError(
                "Supplied sections must be an integer greater than or equal to 3!"
            );
        }

        jsuf.validateNonNegativeNum(stepDelay, "delay step");


        // Stops any previous drawings
        this.stopDrawing();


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
     * Draws a spiral in 2 opposing directions.
     * 
     * @param {number} iterations 
     * @param {number} stepDelay 
     */
    duoSpiral(iterations, stepDelay = 25) {
        jsuf.validatePositiveInteger(iterations, "iterations count");
        jsuf.validateNonNegativeNum(stepDelay, "delay step");

        this.stopDrawing();


        const turtleCount = 2;

        const colors = ["red", "orange"];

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


    /**
     * @typedef {object} DesignsParams
     * @property {number} [sideLength=100]
     * @property {number} [sections=100]
     * @property {boolean} [fill=false]
     * @property {number} [stepDelay=10]
     */


    /**
     * @param {DesignsParams} options 
     */
    starOfDavid({
            sideLength = 100,
            sections = 100,
            fill = false,
            stepDelay = 10
        }= {}) {

        jsuf.validateFiniteNum(sideLength, "side length");
        jsuf.validatePositiveInteger(sections, "sections value");
        jsuf.validateBoolean(fill, "fill value");
        jsuf.validateNonNegativeNum(stepDelay, "delay step");


        // Stops any previous drawings
        this.stopDrawing();

        const turtleCount = 1;
        const colors = ["cyan"];

        // Length for each individual section.
        const forwardLength = sideLength / sections;


        // A list of one turtle.
        const turtles = turtle.turtleFactory(
            this.#canvas,
            colors,
            turtleCount
        );


        /**
         * This function handles the intervals in the animated process of the shape.
         * 
         * @param {turtle.CanvasTurtle} tl 
         */
        function* drawStarOfDavid(tl) {

            for (let iteration = 0; iteration < 6; iteration++) {
                tl.setPenState("up");

                for (let step = 0; step < sections; step++) {
                    tl.forward(forwardLength);
                    yield;
                }

                tl.setPenState("down").right(60);

                for (let triangleSide = 0; triangleSide < 3; triangleSide++) {
                    for (let step = 0; step < sections; step++) {
                        tl.forward(forwardLength);
                        yield;
                    }

                    tl.right(120);
                }

                tl.left(60).setPenState("up");

                for (let step = 0; step < sections; step++) {
                    tl.backward(forwardLength);
                    yield;
                }

                tl.setPenState("down").left(60);
            }
        }

        const steps = drawStarOfDavid(turtles[0]);

        const currentInterval = setInterval(() => {
            const { done } = steps.next();

            if (done) {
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
     * @param {DesignsParams} options 
     */
    hexaflowerTri({
            sideLength = 100,
            sections = 100,
            fill = false,
            stepDelay = 10
        } = {}) {

        jsuf.validatePositiveNum(sideLength, "side length");
        jsuf.validatePositiveInteger(sections, "sections");
        jsuf.validateBoolean(fill, "fill option");
        jsuf.validateNonNegativeNum(stepDelay, "delay step");

        // Stops any previous drawings.
        this.stopDrawing();


        const diagonal = (sideLength * jsuf.sine(120)) / jsuf.sine(30);

        const turtleCount = 1;
        const colors = ["purple"];

        const turtles = turtle.turtleFactory(
            this.#canvas,
            colors,
            turtleCount
        );

        const tl = turtles[0];

        let iterations = 0;

        const firstTriangleOptions = new ktgu.CanvasTriangleOptions(
            diagonal,
            sideLength,
            sideLength,
            sections,
            false,
            stepDelay,
            fill
        )

        const secondTriangleOptions = new ktgu.CanvasTriangleOptions(
            sideLength,
            sideLength,
            diagonal,
            sections,
            false,
            stepDelay,
            fill
        )

        const drawPair = () => {
            tl.triangle(firstTriangleOptions);

            tl.left(30);

            tl.triangle(secondTriangleOptions);

            tl.left(30);

            tl.afterQueue(() => {
                iterations++;

                if (iterations < 6) {
                    this.#interval = setTimeout(drawPair, stepDelay);
                } else {
                    this.#interval = null;
                }
            });
        };

        drawPair();
        
        return this;
    }
}