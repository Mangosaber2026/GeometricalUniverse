export interface TurtlePosition {
    x: number;
    y: number;
    angle: number;
}


export interface GeneratorOptions {
    sections?: number,
    clockwise?: boolean
}


export interface AdvancedTurtleReturn extends TurtlePosition {
    penDown: boolean
}


export interface CircleOptions extends GeneratorOptions {
    radius?: number,
    angle?: number
}


export interface RectangleOptions extends GeneratorOptions {
    width?: number, 
    height?: number
}


export interface SquareOptions extends GeneratorOptions {
    side?: number
}


export interface PolygonOptions extends GeneratorOptions {
    sideNum?: number,
    sideLength?: number
}


export interface TriangleOptions extends GeneratorOptions {
    sideA?: number,
    sideB?: number,
    sideC?: number
}


export interface Circles6Options extends GeneratorOptions {
    radius?: number
}


export interface Circles6Frame {
    turtle1: AdvancedTurtleReturn,
    turtle2: AdvancedTurtleReturn,
    turtle3: AdvancedTurtleReturn,
    turtle4: AdvancedTurtleReturn,
    turtle5: AdvancedTurtleReturn,
    turtle6: AdvancedTurtleReturn
}


/**
 * This class is the foundational mathematical engine of the turtle, which is inspired by Python's turtle module.
 * 
 * This class maintains its own cartesian plane and provides generators for different shapes and designs, and an internal "turtle", whose states are also tracked.
 * 
 * The turtle's states include its position and orientation:
 * 
 * Position:
 * 
 *      xCoor -> x coordinate.
 * 
 *      yCoor -> y coordinate.
 * 
 * Orientation:
 * 
 *      angle -> angle in degrees.
 */
export class TurtleEngine {
    
    /**
     * This function sets the internal x coordinate to the supplied one.
     * 
     * @param coor - The value for the x coordinate.
     */
    setX(coor: number): this;


    /**
     * This function sets the internal y coordinate to the supplied one.
     * 
     * @param coor - The value for the y coordinate.
     */
    setY(coor: number): this;


    /**
     * This function sets the internal angle to the supplied one.
     * 
     * @param angle - Some angle in degrees.
     */
    setAngle(angle: number): this;


    /**
     * This function returns the current x coordinate.
     */
    getX(): number;


    /**
     * This function returns the current y coordinate.
     */
    getY(): number;


    /**
     * This function returns the current angle.
     */
    getAngle(): number;


    /**
     * This function returns the current x and y coordinates in a list.
     */
    getPos(): [number, number];


    /**
     * This function changes the current angle by turning right by the supplied angle.
     * 
     * @param givenAngle - The angle in degrees.
     */
    right(givenAngle: number): this; 


    /**
     * This function is a wrapper function for {@linkcode TurtleEngine.right}.
     * 
     * @param givenAngle - The angle in degrees.
     */
    rt(givenAngle: number): this;


    /**
     * This function changes the current angle by turning left by the supplied angle.
     * 
     * @param givenAngle - The angle in degrees.
     */
    left(givenAngle: number): this;


    /**
     * This function is a wrapper function for {@linkcode TurtleEngine.left}.
     * 
     * @param givenAngle - The angle in degrees.
     */
    lt(givenAngle: number): this;


    /**
     * This function changes the current turtle position by moving forward by the supplied distance.
     * 
     * @param distance - The distance in pixels.
     */
    forward(distance: number): this;


    /**
     * This function is a wrapper function for {@linkcode TurtleEngine.forward}.
     * 
     * @param distance - The distance in pixels.
     */
    fd(distance: number): this;


    /**
     * This function changes the current turtle position by moving backward by the supplied distance using {@linkcode TurtleEngine.forward | TurtleGeometry.forward(-distance)}.
     * 
     * @param distance - The distance in pixels.
     */
    backward(distance: number): this;


    /**
     * This function is a wrapper function for {@linkcode TurtleEngine.backward}.
     * 
     * @param distance - The distance in pixels.
     */
    bk(distance: number): this;


    /**
     * This function generates coordinates for the approximated polygon circle.
     * 
     * @param options - Configuation options for the circle.
     * @yields {TurtlePosition} The next turtle position and orientation.
     */
    circle(options?: CircleOptions): Generator<TurtlePosition, this, unknown>;


    /**
     * This function generates coordinates for an animated rectangle.
     * 
     * @param option - Configuration options for the rectangle.
     * @yields {TurtlePosition} The next turtle position and orientation.
     */
    rectangle(options?: RectangleOptions): Generator<TurtlePosition, this, unknown>;


    /**
     * This function generates coordinates for an animated square.
     * 
     * @param options - Configuration options for the square.
     * @yields {TurtlePosition} The next turtle position and orientation.
     */
    square(options?: SquareOptions): Generator<TurtlePosition, this, unknown>;


    /**
     * This function generates coordinates for an animated regular polygon.
     * 
     * @param options - Configuration options for the polygon.
     * @yields {TurtlePosition} The next turtle position and orientation.
     */
    polygon(options?: PolygonOptions): Generator<TurtlePosition, this, unknown>;


    /**
     * This function generates coordinates for an animated triangle.
     * 
     * @param options - Configuration options for the triangle.
     * @yields {TurtlePosition} The next turtle position and orientation.
     */
    triangle(options?: TriangleOptions): Generator<TurtlePosition, this, unknown>;


    /**
     * This function generates coordinates for an aminated circles6.
     * 
     * @param options - Configuration options for circles6.
     * @yields {Circles6Frame} The next turtle position, orientation, and pen state of all 6 turtles.
     */
    circles6(options?: Circles6Options): Generator<Circles6Frame, this, unknown>;
}