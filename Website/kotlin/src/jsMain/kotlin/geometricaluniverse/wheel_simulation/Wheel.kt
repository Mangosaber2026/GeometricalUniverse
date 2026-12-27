package geometricaluniverse.wheel_simulation

import geometricaluniverse.mathematics.Vector2D
import geometricaluniverse.mathematics.numericalextensions.cosDegrees
import geometricaluniverse.mathematics.numericalextensions.sinDegrees
import geometricaluniverse.mathematics.numericalextensions.squared
import geometricaluniverse.mathematics.numericalextensions.toDegrees
import geometricaluniverse.validators.validateList
import geometricaluniverse.validators.validatePositiveDouble
import geometricaluniverse.validators.validateType

import org.w3c.dom.HTMLCanvasElement
import kotlin.math.atan2


data class WheelOptions(
    val mass: Double? = null,

    val radius: Double? = null,

    val centerX: Double? = null,
    val centerY: Double? = null,

    val angularVelocity: Double? = null,

    val heading: Double? = null,

    val dots: Int? = null,
    val dotsColors: List<String>? = null,
    val dotsShapes: List<String>? = null,
    val dotsShapeSize: Vector2D? = null,

    val spokes: Int? = null,
    val spokesPenSize: Double? = null,
    val spokesColors: List<String>? = null
)


class Wheel(
    private val canvas: HTMLCanvasElement,
    other: WheelOptions
) {
    //* 📝 Conversion unit from Physics to Turtle Graphics
    val pixelsPerMeter = 100.0
    
    //* 📝 ========== Configurations for the actual wheel ==========
    val mass: Double = validatePositiveDouble(other.mass ?: 1.0)       //? Unit: kilograms (kg)
    
    val radius: Double = other.radius ?: 1.0     //? Unit: meters (m)

    //* 📝 Starting point of rotation.
    var position: Vector2D = Vector2D(
        validateType<Double>(other.centerX),        //? Unit: meters (m)
        validateType<Double>(other.centerY)         //? Unit: meters (m)
    )
    
    //* 📝 Acceleration on the axis perpendicular to the wheel facing 270°.
    var acceleration: Vector2D = Vector2D(0.0, 0.0)     //? Unit: m/s²
    
    var angularVelocity: Double = other.angularVelocity?: -1.0

    //* 📝 var > 0 --> forward acceleration, var < 0 --> backward acceleration, var = 0 --> constant velocity.
    var appliedForce: Double = 0.0      //? Unit: Newtons (N)
    
    var totalWork: Double = 0.0     //? Unit: Joules (J)
    
    var heading: Double = other.heading?: 0.0       //? Unit: degrees (°), 0° -> East, 90° -> North
    
    val momentOfInertia: Double = 0.5 * mass * radius.squared()
    
    val linearVelocity: Double 
        get() = -radius * angularVelocity
        
    var velocity: Vector2D 
        get() = Vector2D(
        linearVelocity * heading.cosDegrees(),
        linearVelocity * heading.sinDegrees()
        )
        
        set(value) {
            val speed = value.magnitude()
            
            if (speed != 0.0) {
                val angle = atan2(value.y, value.x).toDegrees()
                
                heading = ((angle % 360.0) + 360.0) % 360.0
            }
            
            angularVelocity = -speed / radius
        }
        
    val linearAcceleration: Double 
        get() = appliedForce / (
            mass + momentOfInertia / radius.squared()
        )
        
        
    val angularAcceleration: Double 
        get() = -linearAcceleration / radius        //? Unit: rad/s²

    val translationalKineticEnergy: Double
        get() = 0.5 * mass * velocity.magnitudeSquared()        //? Unit: Joules (J)
        
    val rotationalKineticEnergy: Double
        get() = 0.5 * momentOfInertia * angularVelocity.squared()       //? Unit: Joules (J)
        
    val kineticEnergy: Double 
        get() = translationalKineticEnergy + rotationalKineticEnergy        //? Unit: Joules (J)
        
    val power: Double
        get() = appliedForce * linearVelocity       //? Unit: watt (W)
    
    val dots: Int = other.dots ?: 50
    val dotsColors: List<String> = validateList<String>(other.dotsColors ?: listOf("green"))
    val dotsShapes: List<String> = validateList<String>(other.dotsShapes ?: listOf("circle"))
    
    val spokes: Int = other.spokes ?: 50
    val spokesPenSize: Double = other.spokesPenSize ?: 2.0
    val spokesColors: List<String> = validateList<String>(other.spokesColors ?: listOf("red"))
    
    
    
}