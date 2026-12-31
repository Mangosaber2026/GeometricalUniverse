package geometricaluniverse.custom_errors


open class GeometricalUniverseException(
    message: String,
    cause: Throwable? = null
) : RuntimeException(message, cause)


/** 
 * This error class is specifically for cases where the type of a value is right, though it fails to meet some condition.
 */
class ConstraintError(message: String) : 
    GeometricalUniverseException(message)