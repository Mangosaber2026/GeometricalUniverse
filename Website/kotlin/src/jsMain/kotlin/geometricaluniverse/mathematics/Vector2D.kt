package geometricaluniverse.mathematics

import geometricaluniverse.mathematics.numericalextensions.squared
import kotlin.js.JsExport
import kotlin.js.JsName
import kotlin.js.ExperimentalJsExport
import kotlin.math.hypot 

import geometricaluniverse.validators.validateType


/** 
 * This class represents a 2 dimensional mathematical vector.
 * 
 * Provided operations vector arithmetic:
 *     addition -> Vector2D(2.0, 1.0) + Vector2D(2.0, 1.0)
 *     subtraction -> Vector2D(2.0, 1.0) - Vector2D(2.0, 1.0)
 *     scalar multiplication -> Vector2D(2.0, 1.0) * 3
 */
@OptIn(ExperimentalJsExport::class)
@JsExport
class Vector2D (
    val x: Double,
    val y: Double
) {

    /** 
     * This function adds another [Vector2D] to [this vector][Vector2D].
     * 
     * @param other The [vector][Vector2D] to add.
     * @return A new [Vector2D] containing the resulting coordinates.
     */
    @JsExport.Ignore
    operator fun plus(other: Vector2D): Vector2D =
        Vector2D(
            x + other.x,
            y + other.y
        )
    

    /** 
     * This function adds another [Vector2D] to [this vector][Vector2D].
     * 
     * @param other The [vector][Vector2D] to add.
     * @return A new [Vector2D] containing the resulting coordinates.
     */
    @JsName("plus")
    fun plusFromJs(other: Any?): Vector2D =
        this + validateType<Vector2D>(other)
    
    
    /** 
     * This function subtracts a [Vector2D] from [this vector][Vector2D].
     * 
     * @param other The [vector][Vector2D] to be subtracted.
     * @return A new [vector][Vector2D] with the resulting coordinates.
     */
    @JsExport.Ignore
    operator fun minus(other: Vector2D): Vector2D =
        Vector2D(
            x - other.x,
            y - other.y
        )
    
        
    /** 
     * This function subtracts a [Vector2D] from [this vector][Vector2D].
     * 
     * @param other The [vector][Vector2D] to be subtracted.
     * @return A new [vector][Vector2D] with the resulting coordinates.
     */
    @JsName("minus")
    fun minusFromJs(other: Any?): Vector2D =
        this - validateType<Vector2D>(other)
        
        
    /** 
     * This function calculates the dot product of [this vector][Vector2D] 
     * and another [vector][Vector2D]
     * 
     * @param other The vector to be multiplied with.
     * @return The dot product: a number.
     */
    @JsExport.Ignore
    operator fun times(other: Vector2D): Double = 
        x * other.x + y * other.y


    /** 
     * This function calculates the dot product of [this vector][Vector2D] 
     * and another [vector][Vector2D]
     * 
     * @param other The vector to be multiplied with.
     * @return The dot product: a number.
     */
    @JsName("dot")
    fun dotVectorFromJs(other: Any?): Double =
        this * validateType<Vector2D>(other)
        
        
    /** 
     * This function scales [this vector][Vector2D] with by a given value.
     * 
     * @param other The value to be used for scaling.
     * @return A new scaled [vector][Vector2D].
     */
    @JsExport.Ignore
    operator fun times(other: Number): Vector2D =
        Vector2D(x * other.toDouble(), y * other.toDouble())

        
    /** 
     * This function scales [this vector][Vector2D] with by a given value.
     * 
     * @param other The value to be used for scaling.
     * @return A new scaled [vector][Vector2D].
     */
    @JsName("scale")
    fun scaleVectorFromJs(other: Any?): Vector2D =
        this * validateType<Number>(other)

    
    /** 
     * This function returns the magnitude/length (hypotenuse) of [this vector][Vector2D]
     * using `√(x² + y²)`.
     */
    fun magnitude() = hypot(x, y)
    
    
    /** 
     * This function returns the squared magnitude of [this vector][Vector2D] using [magnitude()][magnitude].
     */
    fun magnitudeSquared(): Double = x.squared() + y.squared()
}


/** 
 * This function scales [this vector][Vector2D] with by a given value.
 * 
 * @param other The value to be used for scaling.
 * @return A new scaled [vector][Vector2D].
 */
operator fun Number.times(other: Vector2D): Vector2D =
    this * other