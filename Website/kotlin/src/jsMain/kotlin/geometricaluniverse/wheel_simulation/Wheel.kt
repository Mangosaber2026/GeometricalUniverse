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
import org.w3c.dom.CanvasRenderingContext2D
import kotlinx.browser.window
import kotlin.math.atan2
import kotlin.math.sqrt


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
    
    val radius: Double = validatePositiveDouble(other.radius ?: 1.0)     //? Unit: meters (m)

    //* 📝 Starting point of rotation.
    var position: Vector2D = Vector2D(
        validateType<Double>(other.centerX ?: 0.0),        //? Unit: meters (m)
        validateType<Double>(other.centerY ?: 0.0)         //? Unit: meters (m)
    )
    
    //* 📝 Acceleration on the axis perpendicular to the wheel facing 270°.
    var acceleration: Vector2D = Vector2D(0.0, 0.0)     //? Unit: m/s²
    
    var angularVelocity: Double = other.angularVelocity?: -1.0

    //* 📝 var > 0 --> forward acceleration, var < 0 --> backward acceleration, var = 0 --> constant velocity.
    var appliedForce: Double = 0.0      //? Unit: Newtons (N)
    
    var totalWork: Double = 0.0     //? Unit: Joules (J)
    
    var heading: Double = ((other.heading ?: 0.0) % 360.0 + 360.0) % 360.0       //? Unit: degrees (°), 0° -> East, 90° -> North
    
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
    val dotsShapeSize: Vector2D = other.dotsShapeSize ?: Vector2D(0.6, 0.6)
    
    val spokes: Int = other.spokes ?: 50
    val spokesPenSize: Double = other.spokesPenSize ?: 2.0
    val spokesColors: List<String> = validateList<String>(other.spokesColors ?: listOf("red"))

    private val context: CanvasRenderingContext2D =
        canvas.getContext("2d") as CanvasRenderingContext2D

    private val dotAngles: MutableList<Double> =
        (0 until dots).map { index -> index * (360.0 / dots) }.toMutableList()

    private val spokeAngles: MutableList<Double> =
        (0 until spokes).map { index -> index * (360.0 / spokes) }.toMutableList()

    val rightEdge: Double
        get() = canvas.width.toDouble() / (2.0 * pixelsPerMeter)

    val leftEdge: Double
        get() = -rightEdge

    val topEdge: Double
        get() = canvas.height.toDouble() / (2.0 * pixelsPerMeter)

    val bottomEdge: Double
        get() = -topEdge

    fun prepare() {
        drawWheel()
    }

    fun physicsUpdate(physicsDt: Double) {
        val angularDisplacement = angularVelocity * physicsDt +
            0.5 * angularAcceleration * physicsDt * physicsDt

        angularVelocity += angularAcceleration * physicsDt

        val distance = -radius * angularDisplacement
        val workIncrement = appliedForce * distance
        totalWork += workIncrement

        position = Vector2D(
            position.x + distance * heading.cosDegrees(),
            position.y + distance * heading.sinDegrees()
        )

        if (position.x + radius >= rightEdge) {
            position = Vector2D(rightEdge - radius, position.y)
            heading = (180.0 - heading).normalizeAngle()
        } else if (position.x - radius <= leftEdge) {
            position = Vector2D(leftEdge + radius, position.y)
            heading = (180.0 - heading).normalizeAngle()
        }

        if (position.y + radius >= topEdge) {
            position = Vector2D(position.x, topEdge - radius)
            heading = (-heading).normalizeAngle()
        } else if (position.y - radius <= bottomEdge) {
            position = Vector2D(position.x, bottomEdge + radius)
            heading = (-heading).normalizeAngle()
        }

        val angularDisplacementDegrees = angularDisplacement.toDegrees()
        for (index in dotAngles.indices) {
            dotAngles[index] = (dotAngles[index] + angularDisplacementDegrees).normalizeAngle()
        }
        for (index in spokeAngles.indices) {
            spokeAngles[index] = (spokeAngles[index] + angularDisplacementDegrees).normalizeAngle()
        }
    }

    fun drawWheel() {
        val centerXpx = position.x * pixelsPerMeter + canvas.width / 2.0
        val centerYpx = canvas.height / 2.0 - position.y * pixelsPerMeter
        val radiusPx = radius * pixelsPerMeter

        context.beginPath()
        context.arc(centerXpx, centerYpx, radiusPx, 0.0, 2.0 * kotlin.math.PI)
        context.strokeStyle = spokesColors.first()
        context.lineWidth = spokesPenSize
        context.stroke()
    }

    fun render() {
        val centerXpx = position.x * pixelsPerMeter + canvas.width / 2.0
        val centerYpx = canvas.height / 2.0 - position.y * pixelsPerMeter
        val radiusPx = radius * pixelsPerMeter

        context.clearRect(0.0, 0.0, canvas.width.toDouble(), canvas.height.toDouble())

        spokeAngles.forEachIndexed { index, angle ->
            val x = centerXpx + radiusPx * angle.cosDegrees()
            val y = centerYpx - radiusPx * angle.sinDegrees()

            context.beginPath()
            context.moveTo(centerXpx, centerYpx)
            context.lineTo(x, y)
            context.strokeStyle = spokesColors[index % spokesColors.size]
            context.lineWidth = spokesPenSize
            context.stroke()
        }

        dotAngles.forEachIndexed { index, angle ->
            val x = centerXpx + radiusPx * angle.cosDegrees()
            val y = centerYpx - radiusPx * angle.sinDegrees()

            context.beginPath()
            context.arc(
                x,
                y,
                (dotsShapeSize.x * 4.0),
                0.0,
                2.0 * kotlin.math.PI
            )
            context.fillStyle = dotsColors[index % dotsColors.size]
            context.fill()
        }

        drawWheel()
    }

    fun penetrationDepth(other: Wheel): Double {
        val displacement = other.position - position
        return maxOf(0.0, radius + other.radius - displacement.magnitude())
    }

    fun collidesWith(other: Wheel): Boolean {
        val displacement = other.position - position
        return displacement.magnitudeSquared() <= (radius + other.radius).squared()
    }

    fun collisionNormal(other: Wheel): Vector2D? {
        val displacement = other.position - position
        val magnitude = displacement.magnitude()
        if (magnitude == 0.0) return null
        return Vector2D(displacement.x / magnitude, displacement.y / magnitude)
    }

    fun relativeVelocity(other: Wheel): Vector2D =
        other.velocity - velocity

    private fun Double.normalizeAngle(): Double =
        (this % 360.0 + 360.0) % 360.0
}


data class Collision(
    val wheelA: Wheel,
    val wheelB: Wheel,
    val normal: Vector2D,
    val contact: Vector2D
)


class WheelSimulation(
    private val canvas: HTMLCanvasElement,
    val physicsDt: Double = 1.0 / 120.0,
    renderInterval: Int = 16,
    val wheels: MutableList<Wheel> = mutableListOf()
) {
    private var running = false
    private var lastUpdateTime = 0.0
    private var accumulator = 0.0
    private var animationFrameId: Int? = null
    var collisions: List<Pair<Wheel, Wheel>> = emptyList()
        private set

    init {
        require(physicsDt > 0.0 && physicsDt.isFinite()) { "Physics timestep must be positive and finite!" }
        require(renderInterval > 0) { "Render interval must be positive!" }
    }

    fun addWheel(wheel: Wheel): WheelSimulation {
        if (wheel !in wheels) wheels.add(wheel)
        return this
    }

    fun detectCollisions(): List<Pair<Wheel, Wheel>> {
        val result = mutableListOf<Pair<Wheel, Wheel>>()
        for (index in wheels.indices) {
            for (otherIndex in index + 1 until wheels.size) {
                val wheel = wheels[index]
                val other = wheels[otherIndex]
                if (wheel.collidesWith(other)) result.add(Pair(wheel, other))
            }
        }
        return result
    }

    private fun physicsUpdate() {
        for (wheel in wheels) wheel.physicsUpdate(physicsDt)

        collisions = detectCollisions()
        for ([wheelA, wheelB] in collisions) {
            resolveCollision(wheelA, wheelB, 1.0)
        }
    }

    private fun render() {
        for (wheel in wheels) wheel.render()
    }

    private fun animate(timestamp: Double) {
        if (!running) return

        if (lastUpdateTime == 0.0) lastUpdateTime = timestamp
        val elapsedSeconds = (timestamp - lastUpdateTime) / 1000.0
        lastUpdateTime = timestamp
        accumulator += elapsedSeconds

        while (accumulator >= physicsDt) {
            physicsUpdate()
            accumulator -= physicsDt
        }

        render()
        animationFrameId = window.requestAnimationFrame(::animate)
    }

    fun start(): WheelSimulation {
        if (running) return this
        require(wheels.isNotEmpty()) { "At least one wheel must be added to the simulation!" }

        for (wheel in wheels) wheel.prepare()
        running = true
        lastUpdateTime = 0.0
        accumulator = 0.0
        render()
        animationFrameId = window.requestAnimationFrame(::animate)
        return this
    }

    fun stop() {
        running = false
        animationFrameId?.let(window::cancelAnimationFrame)
        animationFrameId = null
    }

    fun calculateImpulse(wheelA: Wheel, wheelB: Wheel, restitution: Double = 1.0): Double? {
        require(restitution.isFinite()) { "Restitution must be finite!" }
        require(restitution in 0.0..1.0) { "Restitution must be between 0 and 1!" }

        val normal = wheelA.collisionNormal(wheelB) ?: return null
        val relativeVelocity = wheelA.relativeVelocity(wheelB)
        val normalVelocity = relativeVelocity * normal
        if (normalVelocity >= 0.0) return 0.0

        val inverseMassA = 1.0 / wheelA.mass
        val inverseMassB = 1.0 / wheelB.mass
        return -(1.0 + restitution) * normalVelocity / (inverseMassA + inverseMassB)
    }

    fun applyImpulse(wheelA: Wheel, wheelB: Wheel, impulse: Double) {
        if (impulse <= 0.0) return

        val normal = wheelA.collisionNormal(wheelB) ?: return
        val impulseVector = normal * impulse

        wheelA.velocity -= impulseVector * (1.0 / wheelA.mass)
        wheelB.velocity += impulseVector * (1.0 / wheelB.mass)
    }

    fun resolveCollision(wheelA: Wheel, wheelB: Wheel, restitution: Double): Double? {
        val impulse = calculateImpulse(wheelA, wheelB, restitution) ?: return null
        applyImpulse(wheelA, wheelB, impulse)
        return impulse
    }
}