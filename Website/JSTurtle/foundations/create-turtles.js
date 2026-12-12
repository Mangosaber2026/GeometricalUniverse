// @ts-check

import { CanvasTurtle } from "../canvas-turtle";
import * as jsuf from "#jsuf";

/**
 * @param {HTMLCanvasElement} canvas
 * @param {string[]} colors
 * @param {number} turtleCount
 */
export function turtleFactory(canvas, colors, turtleCount) {
    if (!(canvas instanceof HTMLCanvasElement)) {
        throw new TypeError("Invalid canvas!");
    }

    if (
        !Array.isArray(colors) ||
        !colors.every(color =>
            jsuf.isString(color) &&
            CSS.supports("color", color)
        )
    ) {
        throw new TypeError("Invalid colors!");
    }

    if (!Number.isInteger(turtleCount) || turtleCount < 0) {
        throw new TypeError(
            "turtleCount must be a non-negative integer!"
        );
    }

    if (turtleCount > 0 && colors.length === 0) {
        throw new RangeError(
            "At least one color must be supplied!"
        );
    }

    return Array.from({ length: turtleCount }, (_, index) => {
        const tls = new CanvasTurtle(canvas);

        tls.setPenColor(colors[index % colors.length]);

        return tls;
    });
}