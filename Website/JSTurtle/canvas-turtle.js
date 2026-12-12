// @ts-check

import * as jsuf from "#jsuf";
import { TurtleGeometry } from "./turtle-geometry.js";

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
     */
    setPenColor(color) {
        if (!jsuf.isString(color)) {
            throw new TypeError(
                "Supplied color must be a string!"
            );
        }

        this.#penColor = color;

        return this;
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

        this.#angle = this.#geometry.right(givenAngle).getAngle();

        return this;
    }

    /**
     * @param {number} givenAngle 
     */
    left(givenAngle) {
        if(!Number.isFinite(givenAngle)) {
            throw new TypeError(
                "Supplied angle must be a finite number!"
            );
        }

        this.#angle = this.#geometry.left(givenAngle).getAngle();

        return this;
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

        const startX = this.#xCoor;
        const startY = this.#yCoor;

        this.#geometry.forward(distance);

        const [newX, newY] = this.#geometry.getPos();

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

        return this;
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
}