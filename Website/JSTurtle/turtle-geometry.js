// @ts-check

import * as jsuf from "#jsuf";


export class TurtleGeometry {

    #angle = 0.0;
    #xCoor = 0.0;
    #yCoor = 0.0;


    /**
     * @param {number} coor
     * @returns {this}
     */
    setX(coor) {
        if (!Number.isFinite(coor)) {
            throw new TypeError(
                "Supplied coordinate for x value must be a finite number!"
            );
        }

        this.#xCoor = coor;

        return this;
    }


    /**
     * @param {number} coor
     * @returns {this}
     */
    setY(coor) {
        if (!Number.isFinite(coor)) {
            throw new TypeError(
                "Supplied coordinate for y value must be a finite number!"
            );
        }

        this.#yCoor = coor;

        return this;
    }


    /**
     * @param {number} angle
     * @returns {this}
     */
    setAngle(angle) {
        if (!Number.isFinite(angle)) {
            throw new TypeError(
                "Supplied angle value must be a finite number!"
            );
        }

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
        if (!Number.isFinite(givenAngle)) {
            throw new TypeError(
                "Supplied angle must be a finite number!"
            );
        }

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


    /**
     * Generates the coordinates of a polygonal circle.
     *
     * @param {{ radius?: number, angle?: number, sections?: number, clockwise?: boolean }} [options]
     * @yields {{ x: number, y: number, angle: number }}
     */
    *circle({
        radius = 100,
        angle = 360,
        sections = 360,
        clockwise = true,
    } = {}) {

        if (!jsuf.isNonNegativeNum(radius) || radius === 0) {
            throw new TypeError(
                "Supplied radius must be a positive finite number!"
            );
        }

        if (!jsuf.isNonNegativeNum(angle) || angle === 0) {
            throw new TypeError(
                "Supplied angle must be a positive finite number!"
            );
        }

        if (!Number.isInteger(sections) || sections < 3) {
            throw new TypeError(
                "Sections must be an integer of at least 3!"
            );
        }

        if (typeof clockwise !== "boolean") {
            throw new TypeError(
                "Clockwise must be a boolean!"
            );
        }

        const turnAngle = angle / sections;

        const forwardDistance =
            2 * radius * Math.sin(
                Math.PI * angle / (360 * sections)
            );

        for (let i = 0; i < sections; i++) {

            this.forward(forwardDistance);

            clockwise
                ? this.right(turnAngle)
                : this.left(turnAngle);

            yield {
                x: this.getX(),
                y: this.getY(),
                angle: this.getAngle(),
            };
        }
    }
}