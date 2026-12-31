package geometricaluniverse.ktturtle.declarations


interface HasLength {
    val length: Double
}

interface RadiusOption {
    val radius: Double
}

interface AngleOption {
    val angle: Double
}

interface ClockwiseOption {
    val clockwise: Boolean
}

interface SectionsOption {
    val sections: Int
}


object TurtleEngineDecl {
    const val CLOCKWISE: Boolean = true
    const val SECTIONS: Int = 0
    const val LENGTH: Double = 100.0
    
    const val CIRCLE_ANGLE: Double = 360.0
    const val CIRCLE_RADIUS: Double = 100.0
    const val CIRCLE_SECTIONS: Int = 360
}


/** 
 * This class contains the values that every single shape takes as parameters for the generator functions.
 */
open class BaseOptions(
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE,
    override val sections: Int = TurtleEngineDecl.SECTIONS
) : ClockwiseOption, SectionsOption


/** 
 * This class is the return type of the shapes generator functions.
 */
data class TurtlePosition(
    val x: Double = 0.0,
    val y: Double = 0.0,
    override val angle: Double = 0.0,
    val penDown: Boolean = true
) : AngleOption


data class CircleOptions(
    override val radius: Double = TurtleEngineDecl.CIRCLE_RADIUS,
    override val angle: Double = TurtleEngineDecl.CIRCLE_ANGLE,
    override val sections: Int = TurtleEngineDecl.CIRCLE_SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE
) : BaseOptions(), RadiusOption, AngleOption


data class PolygonOptions(
    val sideNum: Int = 6,
    override val length: Double = TurtleEngineDecl.LENGTH,
    override val sections: Int = TurtleEngineDecl.SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE
) : BaseOptions(), HasLength


data class TriangleOptions(
    val sideA: Double = TurtleEngineDecl.LENGTH,
    val sideB: Double = TurtleEngineDecl.LENGTH,
    val sideC: Double = TurtleEngineDecl.LENGTH,
    override val sections: Int = TurtleEngineDecl.SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE
) : BaseOptions()


// ===============================================
// ========== CUSTOM SHAPES AND DESIGNS ==========
// ===============================================


data class Circles6Options(
    override val radius: Double = TurtleEngineDecl.CIRCLE_RADIUS,
    override val sections: Int = TurtleEngineDecl.SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE
) : RadiusOption, BaseOptions()


data class Circles6Frame(
    val turtle1: TurtlePosition = TurtlePosition(),
    val turtle2: TurtlePosition = TurtlePosition(),
    val turtle3: TurtlePosition = TurtlePosition(),
    val turtle4: TurtlePosition = TurtlePosition(),
    val turtle5: TurtlePosition = TurtlePosition(),
    val turtle6: TurtlePosition = TurtlePosition()
)