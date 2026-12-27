package geometricaluniverse.validators


inline fun <reified T> validateType(
    value: Any?
): T = 
    when (value) {
        is T -> value
        
        else -> throw IllegalArgumentException(
            "Supplied value must be of type ${T::class.simpleName ?: "Unknown"}"
        )
    }
    
    
fun validatePositiveDouble(value: Any?): Double =
    validateType<Double>(value).also { number ->

        require(number.isFinite()) {
            "Supplied value must be finite!"
        }

        require(number > 0.0) {
            "Supplied value must be greater than 0!"
        }
    }
    
    
inline fun <reified T : Any> validateList(
    value: Any?
): List<T> {
    val list = validateType<List<*>>(value)
    
    require(list.isNotEmpty()) {
        "Supplied list must not be empty!"
    }
    
    return list.map {element ->
        validateType<T>(element)
    }
}