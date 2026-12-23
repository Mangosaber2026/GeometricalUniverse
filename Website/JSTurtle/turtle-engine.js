// @ts-check

import * as jsuf from "#jsuf";


export class TurtleEngine {

    #angle = 0.0;
    #xCoor = 0.0;
    #yCoor = 0.0;
    #penDown = true;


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
     * @returns {boolean}
     */
    getPenState() {
        return this.#penDown;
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
        jsuf.validateFiniteNum(distance, "distance");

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
        jsuf.validateFiniteNum(distance, "distance");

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
     * TriangleOptions,
     * Circles6Options,
     * Circles6Frame,
     AdvancedTurtleReturn,
     * } from "./turtle-engine.js" */

    /**
     * Generates the coordinates of a polygonal circle.
     *
     * @param {CircleOptions} [options={}]
     * @returns {Generator<TurtlePosition, this, unknown>}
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

        return this;
    }


    /**
     * Generates the coordinates of a rectangle.
     * 
     * @param {RectangleOptions} options
     * @returns {Generator<TurtlePosition, this, unknown>}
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

        return this;
    }


    /**
     * Generates the coordinates of a square.
     *
     * @param {SquareOptions} options
     * @returns {Generator<TurtlePosition, this, unknown>}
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

        return this;
    }


    /**
     * Generates coordinates for a polygon.
     * 
     * @param {PolygonOptions} options
     * @returns {Generator<TurtlePosition, this, unknown>}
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

        return this;
    }


    /**
     * Generates coordinates for any triangle.
     * 
     * @param {TriangleOptions} options 
     * @returns {Generator<TurtlePosition, this, unknown>}
     */
    *triangle({
        sideA = 100,
        sideB = 100,
        sideC = 100,
        sections = 100,
        clockwise = true
    } = {}) {
        jsuf.validatePositiveNum(sideA, "side A length");
        jsuf.validatePositiveNum(sideB, "side B length");
        jsuf.validatePositiveNum(sideC, "side C length");
        jsuf.validatePositiveInteger(sections, "sections");
        jsuf.validateBoolean(clockwise, "clockwise value");

        if (
            !((sideA + sideB) > sideC) || 
            !((sideB + sideC > sideA)) || 
            !((sideC + sideA) > sideB)) {
                throw new Error(`
                        Supplied values for the sides must satisfy the triangle inequality:
                        a + b > c; a + c > b; b + c > a
                        for the shape to be a triangle!
                    `);
        }


        // Angles starting from the first turn after completing side A.
        const cosineA = (sideA**2 + sideB**2 - sideC**2) / (2 * sideA * sideB);

        const angleA = 180 - jsuf.degrees(Math.acos(
            jsuf.arcTrigMaxMin(cosineA)
        ));

        const cosineB = (sideB**2 + sideC**2 - sideA**2) / (2 * sideB * sideC);

        const angleB = 180 - jsuf.degrees(Math.acos(
            jsuf.arcTrigMaxMin(cosineB)
        ));

        const cosineC = (sideC**2 + sideA**2 - sideB**2) / (2 * sideC * sideA);

        const angleC = 180 - jsuf.degrees(Math.acos(
            jsuf.arcTrigMaxMin(cosineC)
        ));

        const angles = [angleA, angleB, angleC];

        // Interval distances of each side.
        const forwardDistanceA = sideA / sections;
        const forwardDistanceB = sideB / sections;
        const forwardDistanceC = sideC / sections;

        const distances = [forwardDistanceA, forwardDistanceB, forwardDistanceC];


        // Iteration loop for the 3 sides.
        for (let side = 0; side < 3; side++) {

            // Iteration loop for the interval distances of each side.
            for (let sideIter = 0; sideIter < sections; sideIter++) {
                this.forward(distances[side]);
                yield {
                    x: this.getX(),
                    y: this.getY(),
                    angle: this.getAngle()
                }
            }    
            
            clockwise
                ? this.right(angles[side])
                : this.left(angles[side]);
        }       

        return this;
    }


    /**
     * Generates coordinates for each circle of the 6 circles.
     * 
     * @param {{radius?: number, sections?: number, clockwise?: boolean}} options
     * @returns {Generator<Circles6Frame, this, unknown>}
     */
    *circles6({
        radius = 360,
        sections = 720,
        clockwise = true
    } = {}) {
        jsuf.validateNonNegativeNum(radius, "radius");

        if (!(jsuf.isInteger(sections) && sections >= 3)) {
            throw new RangeError(
                "Supplied sections must be an integer greater than or equal to 3!"
            );
        }

        jsuf.validateBoolean(clockwise, "clockwise value");

        const turtleCount = 6;

        // Turning angle for each iteration
        const turnAngle = 360 / sections;

        // Distance for every iteration.
        const forwardDistance = 
            2 * radius * Math.sin(Math.PI / sections);

        // 6 turtle instances with their corresponding headings.
        const engines = [];

        for (let turtleNum = 0; turtleNum < turtleCount; turtleNum++) {
            const newTurtle = new TurtleEngine();

            newTurtle.setAngle(turtleNum * 60);

            engines.push(newTurtle);
        }

        // Iterations of each section of the 6 circles.
        for (let iteration = 0; iteration < sections; iteration++) {

            /** @type {AdvancedTurtleReturn[]} */
            const yieldData = [];

            for (let turtleNum = 0; turtleNum < turtleCount; turtleNum++) {
                const currentTurtle = engines[turtleNum];

                currentTurtle.forward(forwardDistance);

                clockwise ? currentTurtle.right(turnAngle) : currentTurtle.left(turnAngle);

                yieldData.push({
                    x: currentTurtle.getX(),
                    y: currentTurtle.getY(),
                    angle: currentTurtle.getAngle(),
                    penDown: currentTurtle.getPenState()
                });
            }

            yield {
                turtle1: yieldData[0],
                turtle2: yieldData[1],
                turtle3: yieldData[2],
                turtle4: yieldData[3],
                turtle5: yieldData[4],
                turtle6: yieldData[5]
            }
        }

        return this;
    }
}