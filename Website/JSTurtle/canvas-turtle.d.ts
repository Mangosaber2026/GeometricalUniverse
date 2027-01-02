import type { 
    KTTurtleEngine,
    CircleOptions,
    RectangleOptions,
    SquareOptions,
    PolygonOptions,
    TriangleOptions,
    Circles6Options
} from "../kotlin/build/js/packages/GeometricalUniverse/kotlin/GeometricalUniverse.mjs";


export interface RenderingOptions {
    time?: number,
    fill?: boolean
}


export interface CanvasCircleOptions 
    extends CircleOptions, RenderingOptions {}


export interface CanvasRectangleOptions 
    extends RectangleOptions, RenderingOptions {}


export interface CanvasSquareOptions
    extends SquareOptions, RenderingOptions {}


export interface CanvasPolygonOptions
    extends PolygonOptions, RenderingOptions {}


export interface CanvasTriangleOptions
    extends TriangleOptions, RenderingOptions {}


export interface CanvasCircles6Options
    extends Circles6Options, RenderingOptions {}


export type TurtleCommand = () => void | Promise<void>;


/**
 * This class is the foundational turtle, especially designed for JavaScript compatibility.
 * 
 * It uses an internal Cartesian plane which has a wrapper to make it compatible with the HTML Canvas' coordinate plane.
 * 
 * This class contains the base shape functions to draw on an HTML canvas by using coordinates generated
 * from {@linkcode KTTurtleEngine | the geometrical engine} and then rendering them with the canvas "turtle".
 */
export class CanvasTurtle {

    /**
     * This function creates a 2D rendering context from the suppied canvas element.
     * 
     * @param canvasElement - The canvas element from which the context is to be retrieved from.
     * @returns Validated 2D rendering context.
     */
    createContext2D(canvasElement: HTMLCanvasElement): CanvasRenderingContext2D;


    constructor(canvasElement: HTMLCanvasElement, penColor?: string);


    /**
     * This function registers the supplied callback function to the queue once all previous 
     * operations have been successfully executed.
     * 
     * @param callback - The callback function.
     * @returns The parent class {@linkcode CanvasTurtle}
     */
    afterQueue(callback: TurtleCommand): this;


    /**
     * This function returns the current internal x coordinate.
     */
    getX(): number;


    /**
     * This function returns the current internal y coordinate.
     */
    getY(): number;


    /**
     * This function returns the x coordinate of the Cartesian coordinates (0, 0) in the HTML Canvas plane.
     */
    getOriginX(): number;


    /**
     * This function returns the y coordinate of the Cartesian coordinates (0, 0) in the HTML Canvas plane.
     */
    getOriginY(): number;


    /**
     * This function returns the current internal coordinates.
     */
    getPos(): [number, number];


    /**
     * This function returns the current internal angle.
     */
    getAngle(): number;


    /**
     * This function returns the current turtle pen color.
     */
    getPenColor(): string;


    /**
     * This function sets the internal x coordinate to the supplied one.
     * 
     * @param coor - The Cartesian coordinate.
     * @returns - The parent class {@linkcode CanvasTurtle}.
     */
    setX(coor: number): this;


    /**
     * This function sets the internal y coordinate to the supplied one.
     * 
     * @param coor - The Cartesian coordinate.
     * @returns - The parent class {@linkcode CanvasTurtle}
     */
    setY(coor: number): this;


    /**
     * This function sets the x coodinate of the Cartesian coordinates (0, 0) in the HTML Canvas plane to the supplied one.
     * 
     * @param coor - The HTML Canvas coordinate.
     * @returns - The parent class {@linkcode CanvasTurtle}
     */
    setOriginX(coor: number): this;


    /**
     * This function sets the y coodinate of the Cartesian coordinates (0, 0) in the HTML Canvas plane to the supplied one.
     * 
     * @param coor - The HTML Canvas coordinate.
     * @returns - The parent class {@linkcode CanvasTurtle}
     */
    setOriginY(coor: number): this;


    /**
     * This function sets the internal coordinates to the supplied ones.
     * 
     * @param coorX - The Cartesian x coordinate.
     * @param coorY - The Cartesian y coordinate.
     * @returns - The parent class {@linkcode CanvasTurtle}
     */
    setPos(coorX: number, coorY: number): this;


    /**
     * This function sets the turtle's current pen color to the supplied one.
     * 
     * @param color - The turtle's pen color.
     * @returns - The parent class {@linkcode CanvasTurtle}
     */
    setPenColor(color: string): this;


    /**
     * This function sets the turtle's pen state to either up or down.
     * 
     * @param choice - The choice between 'up' and 'down'.
     * @returns - The parent class {@linkcode CanvasTurtle}
     */
    setPenState(choice: string): this;


    /**
     * This function is a wrapper function for {@linkcode CanvasTurtle.setPenState | setPenState()} and sets the turtle's pen state to 'up'.
     * 
     * @returns - The parent class {@linkcode CanvasTurtle}
     */
    penUp(): this;


    /**
     * This function is a wrapper function for {@linkcode CanvasTurtle.setPenState | setPenState()} and sets the turtle's pen state to 'down'.
     * 
     * @returns - The parent class {@linkcode CanvasTurtle}
     */
    penDown(): this;


    /**
     * This function generates evenly distributed turtle colors based on the number of turtles.
     * 
     * @param turtleCount - The number of turtles.
     * @returns An array with the turtle colors in strings.
     */
    generateColors(turtleCount: number): Array<string>;


    /**
     * This function changes the angle of the turtle by turning it right by the supplied angle.
     * 
     * @param givenAngle - The angle of right turn in degrees.
     * @returns The parent class {@linkcode CanvasTurtle}
     */
    right(givenAngle: number): this;


    /**
     * This function changes the angle of the turtle by turning it left by the supplied angle.
     * 
     * @param givenAngle - The angle of left turn in degress.
     * @returns The parent class {@linkcode CanvasTurtle}
     */
    left(givenAngle: number): this;


    /**
     * This function moves the turtle forward by the supplied distance.
     * 
     * @param distance - The distance in pixels.
     * @returns The parent class {@linkcode CanvasTurtle}
     */
    forward(distance: number): this;


    /**
     * This function moves the turtle backward by the supplied distance.
     * 
     * @param distance - The distance in pixels.
     * @returns The parent class {@linkcode CanvasTurtle}
     */
    backward(distance: number): this;


    /**
     * This function draws a polygonal animated circle with the supplied configurations.
     * 
     * Note: This function can also be used to draw regular polygons with the right configurations.
     * 
     * @param options - The configuration options.
     * @returns The parent class {@linkcode CanvasTurtle}
     */
    circle(options: CanvasCircleOptions): this;


    /**
     * This function draws an animated rectangle with the supplied configurations.
     * 
     * Note: This function can also be used to draw squares with the right configurations.
     * 
     * @param options - The configuration options.
     * @returns The parent class {@linkcode CanvasTurtle}
     */
    rectangle(options: CanvasRectangleOptions): this;


    /**
     * This function draws an animated square with the supplied configurations by wrapping the 
     * {@linkcode CanvasTurtle.rectangle} function.
     * 
     * @param options - The configuration options.
     * @returns The parent class {@linkcode CanvasTurtle}
     */
    square(options: CanvasSquareOptions): this;


    /**
     * This function draws an animated polygon with the supplied configurations.
     * 
     * @param options - The configuration options.
     * @returns The parent class {@linkcode CanvasTurtle}
     */
    polygon(options: CanvasPolygonOptions): this;


    /**
     * This function draws an animated triangle with the supplied configurations.
     * 
     * @param options - The configuration options.
     * @returns The parent class {@linkcode CanvasTurtle}
     */
    triangle(options: CanvasTriangleOptions): this;


    /**
     * This function draws an animated circles6 with the supplied configurations.
     * 
     * @param options - The configuration options.
     * @returns The parent class {@linkcode CanvasTurtle}
     */
    circles6(options: CanvasCircles6Options): this;
}