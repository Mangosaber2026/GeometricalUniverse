package geometricaluniverse.validators

import geometricaluniverse.custom_errors.ConstraintError


fun validateIntCount(
    value: Int,
    minimum: Int? = null,
    maximum: Int? = null
) = validateType<Int>(value).also { number ->

    minimum?.let { min ->
        if (number < min) {
            throw ConstraintError(
                "Supplied value must be at least $min!"
            )
        }
    }

    maximum?.let { max ->
        if (number > max) {
            throw ConstraintError(
                "Supplied value must be at most $max!"
            )
        }
    }
}