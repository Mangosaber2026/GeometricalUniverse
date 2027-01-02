@file:OptIn(ExperimentalJsExport::class)

package geometricaluniverse.ktturtle.declarations


@JsExport
interface HasLength {
    val length: Double
}

@JsExport
interface RadiusOption {
    val radius: Double
}

@JsExport
interface AngleOption {
    val angle: Double
}

@JsExport
interface ClockwiseOption {
    val clockwise: Boolean
}

@JsExport
interface SectionsOption {
    val sections: Int
}

@JsExport
interface SideNumOption {
    val sideNum: Int
}

@JsExport
interface RenderingOptions {
    val time: Double
    val fill: Boolean
}

@JsExport
object TurtleEngineDecl {
    const val CLOCKWISE: Boolean = true
    const val SECTIONS: Int = 100
    const val LENGTH: Double = 100.0
    
    const val CIRCLE_ANGLE: Double = 360.0
    const val CIRCLE_RADIUS: Double = 100.0
    const val CIRCLE_SECTIONS: Int = 360
    
    const val TIME: Double = 0.0
    const val FILL: Boolean = false
    
    const val SIDENUM: Int = 6
}


/** 
 * This class contains the values that every single shape takes as parameters for the generator functions.
 */
@JsExport
open class BaseOptions(
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE,
    override val sections: Int = TurtleEngineDecl.SECTIONS
) : ClockwiseOption, SectionsOption


/** 
 * This class is the return type of the shapes generator functions.
 */
@JsExport
data class TurtlePosition(
    val x: Double = 0.0,
    val y: Double = 0.0,
    override val angle: Double = 0.0,
    val penDown: Boolean = true
) : AngleOption


/** 
 * This data class contains the structure for the configuration options for [TurtleEngine.circle][geometricaluniverse.ktturtle.TurtleEngine.circle].
 * 
 * @see [TurtleEngine.circle][geometricaluniverse.ktturtle.TurtleEngine.circle] for the full documentation.
 */
@JsExport
data class CircleOptions(
    override val radius: Double = TurtleEngineDecl.CIRCLE_RADIUS,
    override val angle: Double = TurtleEngineDecl.CIRCLE_ANGLE,
    override val sections: Int = TurtleEngineDecl.CIRCLE_SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE
) : BaseOptions(), RadiusOption, AngleOption


@JsExport
data class CanvasCircleOptions(
    override val radius: Double = TurtleEngineDecl.CIRCLE_RADIUS,
    override val angle: Double = TurtleEngineDecl.CIRCLE_ANGLE,
    override val sections: Int = TurtleEngineDecl.CIRCLE_SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE,
    override val time: Double = TurtleEngineDecl.TIME,
    override val fill: Boolean = TurtleEngineDecl.FILL
) : BaseOptions(), RadiusOption, AngleOption, RenderingOptions


/** 
 * This data class contains the structure for the configuration options for [TurtleEngine.polygon][geometricaluniverse.ktturtle.TurtleEngine.polygon].
 * 
 * @see [TurtleEngine.polygon][geometricaluniverse.ktturtle.TurtleEngine.polygon] for the full documentation.
 */
@JsExport
data class PolygonOptions(
    override val sideNum: Int = TurtleEngineDecl.SIDENUM,
    override val length: Double = TurtleEngineDecl.LENGTH,
    override val sections: Int = TurtleEngineDecl.SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE
) : BaseOptions(), HasLength, SideNumOption


@JsExport
data class CanvasPolygonOptions(
    override val sideNum: Int = TurtleEngineDecl.SIDENUM,
    override val length: Double = TurtleEngineDecl.LENGTH,
    override val sections: Int = TurtleEngineDecl.SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE,
    override val time: Double = TurtleEngineDecl.TIME,
    override val fill: Boolean = TurtleEngineDecl.FILL
) : BaseOptions(), HasLength, SideNumOption, RenderingOptions


/** 
 * This data class contains the structure for the configuration options for [TurtleEngine.rectangle][geometricaluniverse.ktturtle.TurtleEngine.rectangle].
 * 
 * @see [TurtleEngine.rectangle][geometricaluniverse.ktturtle.TurtleEngine.rectangle] for the full documentation.
 */
@JsExport
data class RectangleOptions(
    val width: Double = TurtleEngineDecl.LENGTH * 2,
    val height: Double = TurtleEngineDecl.LENGTH,
    override val sections: Int = TurtleEngineDecl.SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE
) : BaseOptions()


@JsExport
data class CanvasRectangleOptions(
    val width: Double = TurtleEngineDecl.LENGTH * 2,
    val height: Double = TurtleEngineDecl.LENGTH,
    override val sections: Int = TurtleEngineDecl.SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE,
    override val time: Double = TurtleEngineDecl.TIME,
    override val fill: Boolean = TurtleEngineDecl.FILL
) : BaseOptions(), RenderingOptions


/** 
 * This data class contains the structure for the configuration options for [TurtleEngine.square][geometricaluniverse.ktturtle.TurtleEngine.square].
 * 
 * @see [TurtleEngine.square][geometricaluniverse.ktturtle.TurtleEngine.square] for the full documentation.
 */
@JsExport
data class SquareOptions(
    val side: Double = TurtleEngineDecl.LENGTH,
    override val sections: Int = TurtleEngineDecl.SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE
) : BaseOptions()


@JsExport
data class CanvasSquareOptions(
    val side: Double = TurtleEngineDecl.LENGTH,
    override val sections: Int = TurtleEngineDecl.SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE,
    override val time: Double = TurtleEngineDecl.TIME,
    override val fill: Boolean = TurtleEngineDecl.FILL
) : BaseOptions(), RenderingOptions


/** 
 * This data class contains the structure for the configuration options for [TurtleEngine.triangle][geometricaluniverse.ktturtle.TurtleEngine.triangle].
 * 
 * @see [TurtleEngine.triangle][geometricaluniverse.ktturtle.TurtleEngine.triangle] for the full documentation.
 */
@JsExport
data class TriangleOptions(
    val sideA: Double = TurtleEngineDecl.LENGTH,
    val sideB: Double = TurtleEngineDecl.LENGTH,
    val sideC: Double = TurtleEngineDecl.LENGTH,
    override val sections: Int = TurtleEngineDecl.SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE
) : BaseOptions()


@JsExport
data class CanvasTriangleOptions(
    val sideA: Double = TurtleEngineDecl.LENGTH,
    val sideB: Double = TurtleEngineDecl.LENGTH,
    val sideC: Double = TurtleEngineDecl.LENGTH,
    override val sections: Int = TurtleEngineDecl.SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE,
    override val time: Double = TurtleEngineDecl.TIME,
    override val fill: Boolean = TurtleEngineDecl.FILL
) : BaseOptions(), RenderingOptions


// ===============================================
// ========== CUSTOM SHAPES AND DESIGNS ==========
// ===============================================


/** 
 * This data class is used for the configuration options of [TurtleEngine.circles6][geometricaluniverse.ktturtle.TurtleEngine.circles6].
 * 
 * @see [TurtleEngine.circles6][geometricaluniverse.ktturtle.TurtleEngine.circles6] for the full documentation.
 */
@JsExport
data class Circles6Options(
    override val radius: Double = TurtleEngineDecl.CIRCLE_RADIUS,
    override val sections: Int = TurtleEngineDecl.SECTIONS,
    override val clockwise: Boolean = TurtleEngineDecl.CLOCKWISE
) : RadiusOption, BaseOptions()


/** 
 * This is a data class containing the structure for the positions and angles of the 6 turtles returned by the 
 * [circles6][geometricaluniverse.ktturtle.TurtleEngine.circles6] function. 
 */
@JsExport
data class Circles6Frame(
    val turtle1: TurtlePosition = TurtlePosition(),
    val turtle2: TurtlePosition = TurtlePosition(),
    val turtle3: TurtlePosition = TurtlePosition(),
    val turtle4: TurtlePosition = TurtlePosition(),
    val turtle5: TurtlePosition = TurtlePosition(),
    val turtle6: TurtlePosition = TurtlePosition()
)