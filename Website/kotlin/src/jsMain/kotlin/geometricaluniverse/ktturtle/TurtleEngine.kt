@file:OptIn(ExperimentalJsExport::class)

package geometricaluniverse.ktturtle

import geometricaluniverse.custom_errors.ConstraintError
import geometricaluniverse.mathematics.Vector2D
import geometricaluniverse.ktturtle.declarations.*
import geometricaluniverse.mathematics.numericalextensions.*
import geometricaluniverse.validators.*

import kotlin.math.*
import kotlin.js.JsExport
import kotlin.js.JsName
import kotlin.js.ExperimentalJsExport
    
    
const val FULL_ROTATION: Double = 360.0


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
@JsExport
@JsName("KTTurtleEngine")
class TurtleEngine {
    var angle: Double = 0.0
        set(givenAngle) {
            field = 
                ((validateFiniteDouble(givenAngle) % FULL_ROTATION) + FULL_ROTATION) % FULL_ROTATION
        }
    
    
    var xCoor: Double = 0.0
        set(coor) {
            field = validateFiniteDouble(coor)
        }
    
    var yCoor: Double = 0.0
        set(coor) {
            field = validateFiniteDouble(coor)
        }
    
    var penDown: Boolean = true
        set(value) {
            field = validateType<Boolean>(value)
        }
        
        
    /** 
     * This sets the current x coordinate to the desired one.
     * 
     * @param coor > The x coordinate. 
     */
    fun setX(coor: Double): TurtleEngine {
        this.xCoor = coor
        
        return this
    }
    
    
    /** 
     * This sets the current y coordinate to the desired one.
     * 
     * @param coor > The y coordinate. 
     */
    fun setY(coor: Double): TurtleEngine {
        this.yCoor = coor
        
        return this
    }
    
    
    /** 
     * This function returns the current angle.
     */
    fun getAngle(): Double = this.angle

    
    /** 
     * This function returns the current position of the turtle in a list.
     */
    fun getPos(): Array<Double> = arrayOf(this.xCoor, this.yCoor)
    
    
    /** 
     * This function returns a string with 'down' if the pen is down, otherwise 'up'.
     */
    fun getPenState(): String = if (this.penDown) "down" else "up"
    
    
    /** 
     * This function changes the current angle by turning right by the supplied angle.
     * 
     * @param givenAngle > The angle in degrees.
     */
    fun right(givenAngle: Double): TurtleEngine {
        val newAngle = validateFiniteDouble(givenAngle)

        this.angle -= newAngle
        
        return this
    }
    
    /** 
     * This function is a wrapper function for [right].
     * 
     * @param givenAngle > The angle in degrees.
     */
    fun rt(givenAngle: Double): TurtleEngine = this.right(givenAngle)
    
    
    /** 
     * This function changes the current angle by turning left by the supplied angle.
     * 
     * @param givenAngle > The angle in degrees.
     */
    fun left(givenAngle: Double): TurtleEngine = this.right(
        - validateFiniteDouble(givenAngle)
    )
    
    /** 
     * This function is a wrapper function for [left].
     * 
     * @param givenAngle > The angle in degrees.
     */
    fun lt(givenAngle: Double): TurtleEngine = this.left(givenAngle)
    
    
    /**
     * This function changes the current turtle position by moving forward by the supplied distance.
     * 
     * @param distance > The distance in pixels.
     */
    fun forward(distance: Double): TurtleEngine {
        val validDistance = validateFiniteDouble(distance)

        this.xCoor += validDistance * this.angle.cosDegrees()

        this.yCoor += validDistance * this.angle.sinDegrees()
        
        return this
    }
    
    /** 
     * This function is a wrapper function for [forward].
     * 
     * @param distance > The distance of travel.
     */
    fun fd(distance: Double): TurtleEngine = this.forward(distance)
    
    
    /** 
     * This function changes the current turtle position by moving backward by the supplied distance.
     * 
     * @param distance > The distance of travel.
     */
    fun backward(distance: Double): TurtleEngine = this.forward(
        - validateFiniteDouble(distance)
    )

    /** 
     * This function is a wrapper function for [backward].
     * 
     * @param distance > The distance of travel.
     */
    fun bk(distance: Double): TurtleEngine = this.backward(distance)
    
    
    internal fun <T> sequenceToJsGenerator(
        sequenceFactory: () -> Sequence<T>
    ): dynamic {

        val iterator = sequenceFactory().iterator()

        val hasNext: () -> Boolean = {
            iterator.hasNext()
        }

        val next: () -> T = {
            iterator.next()
        }

        return js("""
            (function* () {
                while (hasNext()) {
                    yield next();
                }
            })()
        """)
    }
    
    
    /** 
     * This function generates coordinates for an arbitrary polygon with the supplied number of sides.
     * 
     * The execution starts with the first side and the heading is preserved, meaning in the end the turtle returns to the same heading as before.
     * 
     * @param options > The configuration options.
     */
    @JsExport.Ignore
    fun polygon(
        options: PolygonOptions = PolygonOptions()
    ): Sequence<TurtlePosition> = sequence { 
        
        val sideNum = validateType<Int>(options.sideNum).also { sideCount -> 
            if (sideCount < 3) {
                throw ConstraintError("Supplied number of sides must be at least 3!")
            }
        } 
        
        val sideLength = validatePositiveDouble(options.length)
        val sections = validateIntCount(options.sections, 1)
        val clockwise = validateType<Boolean>(options.clockwise)
        
        val turnAngle =
            (if (options.clockwise) -FULL_ROTATION else FULL_ROTATION) / sideNum
            
        val forwardDistance = options.length / options.sections
        
        repeat(sideNum) {
            repeat(sections) {
                this@TurtleEngine.forward(forwardDistance)
                
                yield(
                    TurtlePosition(
                        x = this@TurtleEngine.xCoor,
                        y = this@TurtleEngine.yCoor,
                        angle = this@TurtleEngine.angle
                    )
                )
            }
            
            if (clockwise) {
                this@TurtleEngine.right(turnAngle)
            } else {
                this@TurtleEngine.left(turnAngle)
            }
        }
    }.constrainOnce()
    
    
    /** 
     * @see [polygon]
     */
    @JsName("polygon")
    fun jsPolygon(
        options: PolygonOptions = PolygonOptions()
    ): dynamic =
        this.sequenceToJsGenerator {
            this.polygon(options)
        }
        
        
    /** 
     * This function generates coordinates for a rectangle with the supplied width and height.
     * 
     * The execution starts with the width followed by a turn to the right or left depending on the clockwise configuration, continuing with height. 
     * 
     * @param options > The configuration options.
     */
    @JsExport.Ignore
    fun rectangle(
        options: RectangleOptions = RectangleOptions()
    ): Sequence<TurtlePosition> = sequence {
         
        val width = validatePositiveDouble(options.width)
        val height = validatePositiveDouble(options.height)
        val sections = validateIntCount(options.sections, 1)
        val clockwise = validateType<Boolean>(options.clockwise)
        
        val widthDistance = width / sections
        val heightDistance = height / sections
        
        val turnAngle = 90.0
        
        repeat(2) {
            repeat(sections) {
                this@TurtleEngine.forward(widthDistance)
                
                yield(TurtlePosition(
                    x = this@TurtleEngine.xCoor,
                    y = this@TurtleEngine.yCoor,
                    angle = this@TurtleEngine.angle,
                    penDown = this@TurtleEngine.penDown
                ))
            }
            
            if (clockwise) this@TurtleEngine.right(turnAngle) else this@TurtleEngine.left(turnAngle)
            
            repeat(sections) {
                this@TurtleEngine.forward(heightDistance)
                
                yield(TurtlePosition(
                    x = this@TurtleEngine.xCoor,
                    y = this@TurtleEngine.yCoor,
                    angle = this@TurtleEngine.angle,
                    penDown = this@TurtleEngine.penDown
                ))
            }
            
            if (clockwise) this@TurtleEngine.right(turnAngle) else this@TurtleEngine.left(turnAngle)
        }
    }.constrainOnce()
    
    /** 
     * @see [rectangle]
     */
    @JsName("rectangle")
    fun jsRectangle(
        options: RectangleOptions = RectangleOptions()
    ): dynamic = 
        this.sequenceToJsGenerator { 
            this.rectangle(options)
        }
        
        
    /** 
     * This function generates coordinates for a square using [rectangle], where the supplied side is passed as the width and height of the rectangle.
     * 
     * @options > The configuration options.
     */
    @JsExport.Ignore
    fun square(
        options: SquareOptions = SquareOptions()
    ): Sequence<TurtlePosition> {
        val side = validatePositiveDouble(options.side)
        val sections = validateIntCount(options.sections, 1)
        val clockwise = validateType<Boolean>(options.clockwise)
        
        return this.rectangle(RectangleOptions(
            width = side,
            height = side,
            sections = sections,
            clockwise = clockwise
        ))
    }

    /** 
     * @see [square]
     */
    fun jsSquare(
        options: SquareOptions = SquareOptions()
    ): dynamic = 
        this.sequenceToJsGenerator { 
            this.square(options)
        }

    
    /** 
     * This function generates coordinates for an approximated polygonal circle with the number of sides being the configured sections.
     * 
     * @options > The configuration options. 
     */
    @JsExport.Ignore    
    fun circle(
        options: CircleOptions = CircleOptions()
    ): Sequence<TurtlePosition> {
        
        val radius = validateFiniteDouble(options.radius)
        val angle = validateFiniteDouble(options.angle)
        val sections = validateType<Int>(options.sections).also { number -> 
            if (number < 3) {
                throw ConstraintError("Supplied sections must be at least 3!")
            }
        }
        
        val clockwise = validateType<Boolean>(options.clockwise)

        val sideLength = 2 * radius * sin(PI / sections)
            
        return this@TurtleEngine.polygon(
            PolygonOptions(
                sideNum = sections,
                length = sideLength,
                sections = 1,
                clockwise = clockwise
            )
        )
    }
    
    /** 
     * @see [circle]
     */
    @JsName("circle")
    fun jsCircle(
        options: CircleOptions = CircleOptions()
    ): dynamic = 
        this.sequenceToJsGenerator { 
            this.circle(options)
        }
    
    
    /** 
     * This function generates coordinates for an arbitrary triangle with the supplied side lengths, 
     * the path is started with sideA and ends with sideC, the first turn is made once sideA has finished, meaning initial heading is preserved when generating coordinates for sideA.
     * 
     * @param > The configuration options.
     */
    @JsExport.Ignore
    fun triangle(
        options: TriangleOptions = TriangleOptions()
    ): Sequence<TurtlePosition> = sequence { 
        val sideA = validatePositiveDouble(options.sideA)
        val sideB = validatePositiveDouble(options.sideB)
        val sideC = validatePositiveDouble(options.sideC)
        
        if (
            !((sideA + sideB) > sideC) || 
            !((sideB + sideC > sideA)) || 
            !((sideC + sideA) > sideB)
        ) {
            throw ConstraintError("""
                Supplied values for the sides must satisfy the triangle inequality:
                a + b > c; a + c > b; b + c > a
                for the shape to be a triangle!
            """.trimIndent())
        }
        
        val sections = validateIntCount(options.sections, 1)
        val clockwise = validateType<Boolean>(options.clockwise)
        
        val sideASquare = sideA.squared()
        val sideBSquare = sideB.squared()
        val sideCSquare = sideC.squared()
        
        // Angles starting from the first turn after completing side A.
        val cosineA = (sideASquare + sideBSquare - sideCSquare) / (2 * sideA * sideB)
        
        val angleA = 180 - cosineA.acosDegrees()
        
        val cosineB = (sideBSquare + sideCSquare - sideASquare) / (2 * sideB * sideC)
        
        val angleB = 180 - cosineB.acosDegrees()
        
        val cosineC = (sideCSquare + sideASquare - sideBSquare) / (2 * sideC * sideA)
        
        val angleC = 180 - cosineC.acosDegrees()
        
        val angles = listOf(angleA, angleB, angleC)
        
        val distances = listOf(
            sideA / sections,
            sideB / sections,
            sideC / sections
        )
        
        repeat(3) { side -> 
            
            repeat(sections) {
                this@TurtleEngine.forward(distances[side])
                
                yield(
                    TurtlePosition(
                        x = this@TurtleEngine.xCoor,
                        y = this@TurtleEngine.yCoor,
                        angle = this@TurtleEngine.angle,
                        penDown = this@TurtleEngine.penDown
                    )
                )
            }
            
            if (clockwise) {
                this@TurtleEngine.right(angles[side])
            } else {
                this@TurtleEngine.left(angles[side])
            }
        }
    }.constrainOnce()
    
    /** 
     * @see [triangle]
     */
    @JsName("triangle")
    fun jsTriangle(
        options: TriangleOptions = TriangleOptions()
    ): dynamic = 
        this.sequenceToJsGenerator { 
            this.triangle(options)
        }
    
    
    /** 
     * This function generates coordinates for 6 circles being drawn simultaneously clockwise or anticlockwise.
     * 
     * @param options > The configuration options.
     * @return A new yield with [Circles6Frame] containing the 6 turtles with their next calculated position.
     */
    @JsExport.Ignore
    fun circles6(
        options: Circles6Options = Circles6Options()
    ): Sequence<Circles6Frame> = sequence { 
        
        val radius = validatePositiveDouble(options.radius)
        val sections = validateIntCount(options.sections, 1)
        val clockwise = validateType<Boolean>(options.clockwise)
        
        val turtleCount = 6
        
        // Turning angle for each iteration.
        val turnAngle = FULL_ROTATION / sections
        
        // Distance for every iteration.
        val forwardDistance =
            2 * radius * sin(PI / sections)
            
        // 6 turtle instances with their corresponding headings.
        val engines = List(turtleCount) { turtleNum ->
            TurtleEngine().apply { 
                this.angle = turtleNum * 60.0
            }
        }
        
        repeat(sections) {
            
            val yieldData = engines.map { currentTurtle ->
                
                currentTurtle.forward(forwardDistance)
                
                if (clockwise) currentTurtle.right(turnAngle) else currentTurtle.left(turnAngle)
                
                TurtlePosition(
                    x = currentTurtle.xCoor,
                    y = currentTurtle.yCoor,
                    angle = currentTurtle.angle,
                    penDown = currentTurtle.penDown
                )
            }
            
            yield(
                Circles6Frame(
                    turtle1 = yieldData[0],
                    turtle2 = yieldData[1],
                    turtle3 = yieldData[2],
                    turtle4 = yieldData[3],
                    turtle5 = yieldData[4],
                    turtle6 = yieldData[5]
                )
            )
        }
    }.constrainOnce()
    
    /** 
     * @see [circles6]
     */
    @JsName("circles6")
    fun jsCircles6(
        options: Circles6Options = Circles6Options()
    ): dynamic = 
        this.sequenceToJsGenerator { 
            this.circles6(options)
        }
}

