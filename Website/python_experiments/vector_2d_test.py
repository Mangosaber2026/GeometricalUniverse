import math
from vector_2d import Vector2D


def check_vector(actual: Vector2D, expected: Vector2D) -> None:
    assert math.isclose(actual.x, expected.x), (
        f"Expected x={expected.x}, received x={actual.x}"
    )
    assert math.isclose(actual.y, expected.y), (
        f"Expected y={expected.y}, received y={actual.y}"
    )


def expect_error(error: type[Exception], operation) -> None:
    try:
        operation()
    except error:
        return
    except Exception as exc:
        raise AssertionError(
            f"Expected {error.__name__}, received {type(exc).__name__}"
        ) from exc

    raise AssertionError(f"Expected {error.__name__}, but no exception was raised!")


# Initial vectors
a = Vector2D(3, 4)
b = Vector2D(1, 2)


# Addition
check_vector(a + b, Vector2D(4, 6))


# Subtraction
check_vector(a - b, Vector2D(2, 2))


# Dot product
assert a @ b == 11


# Scalar multiplication
check_vector(a * 3, Vector2D(9, 12))


# Reflected scalar multiplication
check_vector(3 * a, Vector2D(9, 12))


# Scalar division
check_vector(a / 2, Vector2D(1.5, 2))


# Negative scalar multiplication
check_vector(a * -2, Vector2D(-6, -8))


# Unary negation
check_vector(-a, Vector2D(-3, -4))


# Magnitude
assert math.isclose(abs(a), 5)
assert math.isclose(a.magnitude, 5)


# Squared magnitude
assert a.magnitude_squared == 25


# Normalization
check_vector(a.normalize(), Vector2D(0.6, 0.8))
assert math.isclose(a.normalize().magnitude, 1)


# Zero-vector normalization
expect_error(ValueError, lambda: Vector2D(0, 0).normalize())


# Division by zero
expect_error(ZeroDivisionError, lambda: a / 0)


# Invalid vector addition
expect_error(TypeError, lambda: a + 2)


print("ALL VECTOR2D TESTS PASSED!")