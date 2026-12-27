package geometricaluniverse.mathematics.numericalextensions

import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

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
    
    
fun Double.sinDegrees(): Double =
    sin(toRadians())
    
    
fun Double.cosDegrees(): Double =
    cos(toRadians())