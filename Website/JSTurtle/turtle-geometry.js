// @ts-check

import * as jsuf from "#jsuf";


export class TurtleGeometryEngine {

    #angle = 0.0;
    #xCoor = 0.0;
    #yCoor = 0.0;


    /**
     * @param {number} coor
     * @returns {this}
     */
    setX(coor) {
        jsuf.validateFiniteNum(coor, "x-coordinate");

        this.#xCoor = coor;

        return this;
    }


    /**
     * @param {number} coor
     * @returns {this}
     */
    setY(coor) {
        jsuf.validateFiniteNum(coor, "y-coordinate");

        this.#yCoor = coor;

        return this;
    }


    /**
     * @param {number} angle
     * @returns {this}
     */
    setAngle(angle) {
        jsuf.validateFiniteNum(angle, "angle");

        this.#angle = angle;

        return this;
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
    getAngle() {
        return this.#angle;
    }


    /**
     * @returns {[number, number]}
     */
    getPos() {
        return [this.getX(), this.getY()];
    }


    /**
     * @param {number} givenAngle 
     * @returns {this}
     */
    right(givenAngle) {
        jsuf.validateFiniteNum(givenAngle, "angle");

        this.#angle = (
            (this.#angle - givenAngle) % 360.0 + 360.0
        ) % 360.0;

        return this;
    }


    /**
     * @param {number} givenAngle 
     * @returns {this}
     */
    rt(givenAngle) {
        return this.right(givenAngle);
    }


    /**
     * @param {number} givenAngle 
     * @returns {this}
     */
    left(givenAngle) {
        if(!Number.isFinite(givenAngle)) {
            throw new TypeError(
                "Supplied angle must be a finite number!"
            );
        }

        this.#angle = (
            (this.#angle + givenAngle) % 360.0 + 360.0
        ) % 360.0;

        return this;
    }


    /**
     * @param {number} givenAngle 
     * @returns {this}
     */
    lt(givenAngle) {
        return this.left(givenAngle);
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

        const newX = this.#xCoor
            + distance * jsuf.cosine(this.#angle);

        const newY = this.#yCoor
            + distance * jsuf.sine(this.#angle);

        this.#xCoor = newX;
        this.#yCoor = newY;

        return this;
    }


    /**
     * @param {number} distance 
     * @returns {this}
     */
    fd(distance) {
        return this.forward(distance);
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

        const newX = this.#xCoor
            - distance * jsuf.cosine(this.#angle);

        const newY = this.#yCoor
            - distance * jsuf.sine(this.#angle);

        this.#xCoor = newX;
        this.#yCoor = newY;

        return this;
    }


    /**
     * @param {number} distance 
     * @returns {this}
     */
    bk(distance) {
        return this.backward(distance);
    }


    /** @import { 
     * TurtlePosition, 
     * CircleOptions,
     * RectangleOptions,
     * SquareOptions,
     * PolygonOptions,
     * } from "./turtle-geometry.js" */

    /**
     * Generates the coordinates of a polygonal circle.
     *
     * @param {CircleOptions} [options={}]
     * @returns {Generator<TurtlePosition, void, unknown>}
     */
    *circle({
        radius = 100,
        angle = 360,
        sections = 360,
        clockwise = true,
    } = {}) {

        jsuf.validatePositiveInteger(radius, "radius");
        jsuf.validatePositiveNum(angle, "angle");

        if (!Number.isInteger(sections) || sections < 3) {
            throw new jsuf.ConstraintError(
                "Sections must be an integer of at least 3!"
            );
        }

        jsuf.validateBoolean(clockwise, "clockwise value");

        const sideLength =
            2 * radius * Math.sin(Math.PI / sections);

        yield* this.polygon({
            sideNum: sections,
            sideLength,
            sections: 1,
            clockwise,
        });
    }


    /**
     * Generates the coordinates of a rectangle.
     * 
     * @param {RectangleOptions} options
     * @returns {Generator<TurtlePosition, void, unknown>}
     */
    *rectangle({
        width = 100,
        height = 50,
        sections = 100,
        clockwise = true
    } = {}) {
        
        jsuf.validateNonNegativeNum(height, "height");
        jsuf.validatePositiveInteger(sections, "sections");
        jsuf.validateBoolean(clockwise, "clockwise");

        const widthDistance = width / sections;
        const heightDistance = height / sections;

        const turnAngle = 90;

        for (let i = 0; i < 2; i++) {
            for (let i = 0; i < sections; i++) {
                this.forward(widthDistance);

                yield {
                    x: this.getX(),
                    y: this.getY(),
                    angle: this.getAngle(),
                };
            }

            clockwise ? this.right(turnAngle) : this.left(turnAngle);

            for (let i = 0; i < sections; i++) {
                this.forward(heightDistance);

                yield {
                    x: this.getX(),
                    y: this.getY(),
                    angle: this.getAngle(),
                };
            }

            clockwise ? this.right(turnAngle) : this.left(turnAngle);
        }
    }


    /**
     * Generates the coordinates of a square.
     *
     * @param {SquareOptions} options
     * @returns {Generator<TurtlePosition, void, unknown>}
     */
    *square({
        side = 100,
        sections = 100,
        clockwise = true,
    } = {}) {
        yield* this.rectangle({
            width: side,
            height: side,
            sections,
            clockwise
        });
    }


    /**
     * Generates coordinates for a polygon.
     * 
     * @param {PolygonOptions} options
     * @returns {Generator<TurtlePosition, void, unknown>}
     */
    *polygon({
        sideNum = 6,
        sideLength = 100,
        sections = 100,
        clockwise = true
    } = {}) {

        jsuf.validatePositiveInteger(sideNum);
        if (!(sideNum >= 3)) {
            throw new jsuf.ConstraintError(
                "Supplied sides number must be a positive integer greater or equal to 3!"
            );
        }
        jsuf.validatePositiveNum(sideLength, "side length");
        jsuf.validatePositiveInteger(sections, "sections");
        jsuf.validateBoolean(clockwise, "clockwise value");

        const totalAngles = 180 * ( sideNum - 2);
        const interiorAngle = totalAngles / sideNum;
        const turnAngle = 180 - interiorAngle;

        const forwardDistance = sideLength / sections;

        for (let sideIteration = 0; sideIteration < sideNum; sideIteration++) {
            for (let distance = 0; distance < sections; distance++) {
                this.forward(forwardDistance);

                yield {
                    x: this.getX(),
                    y: this.getY(),
                    angle: this.getAngle(),
                };
            }

            clockwise ? this.right(turnAngle) : this.left(turnAngle);
        }
    }
}