import type { CanvasTurtle } from "../canvas-turtle.js";


/**
 * This function creates an array of {@linkcode CanvasTurtle} instances with their own colors.
 * 
 * If the number of turtles exceeds the number of provided colors, then the colors are cycled through:
 * @example
 * const canvas = document.createElement("canvas");
 * const colors = ["cyan"];
 * const turtleArray = turtleFactory(
 *      canvas,
 *      colors,
 *      3
 * );   // In this case, the color is cycled through to make all 3 turtles cyan.
 * 
 * @param canvas - HTML canvas.
 * @param colors - The colors of the turtles.
 * @param turtleCount - The number of desired turtles.
 * 
 * @example
 * const canvas = document.createElement("canvas");
 * const colors = ["red", "green"];
 * const turtleArray = turtleFactory(
 *      canvas,
 *      colors,
 *      2
 * );   // [CanvasTurtle(), CanvasTurtle()], the first one's color is red and the second one's color is green.
 */
export function turtleFactory(
    canvas: HTMLCanvasElement,
    colors: readonly string[],
    turtleCount: number
): CanvasTurtle[];