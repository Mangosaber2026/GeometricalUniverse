package geometricaluniverse.ktturtle

import geometricaluniverse.custom_errors.ConstraintError
import geometricaluniverse.mathematics.Vector2D
import geometricaluniverse.ktturtle.declarations.*
import geometricaluniverse.mathematics.numericalextensions.*
import geometricaluniverse.validators.*

import kotlin.math.*
    
    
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
    
    
    fun getPenState(): String = if (this.penDown) "down" else "up"
    
    
    /** 
     * This function changes the current angle by turning right by the supplied angle.
     * 
     * @param givenAngle The angle in degrees.
     */
    fun right(givenAngle: Double): TurtleEngine {
        val newAngle = validateFiniteDouble(givenAngle)

        this.angle -= newAngle
        
        return this
    }
    
    /** 
     * This function is a wrapper function for [right].
     * 
     * @param givenAngle The angle in degrees.
     */
    fun rt(givenAngle: Double): TurtleEngine = this.right(givenAngle)
    
    
    /** 
     * This function changes the current angle by turning left by the supplied angle.
     * 
     * @param givenAngle The angle in degrees.
     */
    fun left(givenAngle: Double): TurtleEngine = this.right(
        - validateFiniteDouble(givenAngle)
    )
    
    /** 
     * This function is a wrapper function for [left].
     * 
     * @param givenAngle The angle in degrees.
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
    
    fun fd(distance: Double): TurtleEngine = this.forward(distance)
    
    
    fun backward(distance: Double): TurtleEngine = this.forward(
        - validateFiniteDouble(distance)
    )

    fun bk(distance: Double): TurtleEngine = this.backward(distance)
    
    
    fun polygon(options: PolygonOptions = PolygonOptions()): Sequence<TurtlePosition> = sequence { 
        
        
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

        
    fun circle(options: CircleOptions = CircleOptions()): Sequence<TurtlePosition> {
        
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
    
    
    fun triangle(options: TriangleOptions = TriangleOptions()) = sequence { 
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
        
        val angleA = 180 - cosineA.asinDegrees()
        
        val cosineB = (sideBSquare + sideCSquare - sideASquare) / (2 * sideB * sideC)
        
        val angleB = 180 - cosineB.asinDegrees()
        
        val cosineC = (sideCSquare + sideASquare - sideBSquare) / (2 * sideC * sideA)
        
        val angleC = 180 - cosineC.asinDegrees()
        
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
                        angle = this@TurtleEngine.angle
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
     * This function generates coordinates for 6 circles being drawn simultaneously clockwise or anticlockwise.
     * 
     * @param options The configuration options.
     * @return A new yield with [Circles6Frame] containing the 6 turtles with their next calculated position.
     */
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
}
