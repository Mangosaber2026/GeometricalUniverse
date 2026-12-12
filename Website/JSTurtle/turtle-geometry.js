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
}