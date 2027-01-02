package geometricaluniverse.mathematics.numericalextensions

import geometricaluniverse.validators.validateFiniteDouble
import kotlin.math.*

/**
 * This function returns the square of this number.
 */
fun Double.squared(): Double = this * this


/** 
 * This function converts an angle in degrees to radians.
 */
fun Double.toRadians(): Double = 
    this * PI / 180
    
    
/** 
 * This function converts an angle in radians to degrees.
 */
fun Double.toDegrees(): Double =
    this * 180 / PI
    
    
/** 
 * This function calculates the sine value of a degrees angle.
 */
fun Double.sinDegrees(): Double =
    validateFiniteDouble(this)
        .toRadians()
        .let { sin(it).coerceIn(-1.0, 1.0) }
    
    
/** 
 * This function calculates the cosine value of a degrees angle.
 */
fun Double.cosDegrees(): Double =
    validateFiniteDouble(this)
        .toRadians()
        .let { cos(it).coerceIn(-1.0, 1.0) }
    
    
/** 
 * This function calculates the degress value of the asine of the supplied value.
 */
fun Double.asinDegrees(): Double = 
    asin(this.coerceIn(-1.0, 1.0)).toDegrees()
    
    
fun Double.acosDegrees(): Double =
    acos(this.coerceIn(-1.0, 1.0)).toDegrees()