from dataclasses import dataclass
from typing import overload, Literal, Iterator
import math
import numbers as num

import uf                            # pyright: ignore[reportMissingTypeStubs]


type Real = float | int


@dataclass(frozen=True, slots=True)
class Vector2D:
    x: Real 
    y: Real 


    def __post_init__(self) -> None:
        uf.real_validate()(self.x, "x value")
        uf.real_validate()(self.y, "y value")


    @property
    def magnitude(self) -> float:
        return math.hypot(self.x, self.y)


    @property
    def magnitude_squared(self) -> Real:
        return self.x**2 + self.y**2


    def validate_vector2d(self, other: Vector2D) -> None:
        if not isinstance(other, Vector2D):                 # pyright: ignore[reportUnnecessaryIsInstance]
            raise TypeError("Supplied other must be an instance of Vector2D!")


    def __add__(self, other: Vector2D) -> Vector2D:
        self.validate_vector2d(other)

        return Vector2D(
            self.x + other.x,
            self.y + other.y 
        )

    
    def __sub__(self, other: Vector2D) -> Vector2D:
        self.validate_vector2d(other)

        return Vector2D(
            self.x - other.x,
            self.y - other.y
        )


    def __matmul__(self, other: Vector2D) -> Real:
        self.validate_vector2d(other)

        return self.x * other.x + self.y * other.y


    def __mul__(self, other: Real) -> Vector2D:
        uf.real_validate()(other, "other")

        return Vector2D(
            self.x * other,
            self.y * other
        )


    def __rmul__(self, other: Real) -> Vector2D:
        return self * other


    def __truediv__(self, other: Real) -> Vector2D:
        uf.real_validate()(other, "other")

        return Vector2D(
            self.x / other,
            self.y / other
        )


    def __neg__(self) -> Vector2D:
        return Vector2D(-self.x, -self.y)


    def __abs__(self) -> float:
        return self.magnitude


    @overload
    def __pow__(self, other: Literal[1, 3, 5, 7, 9]) -> Vector2D: ...

    @overload
    def __pow__(self, other: Literal[2, 4, 6, 8, 10]) -> Real: ... 

    @overload
    def __pow__(self, other: int) -> Vector2D | Real: ...

    def __pow__(self, other: int) -> Vector2D | Real:
        uf.int_validate()(other, "other")

        if other < 1:
            raise uf.ConstraintError("Other exponent must be at least 1!")
        
        end_vector = self

        for _ in range(other - 1):
            if isinstance(end_vector, Vector2D):
                end_vector = end_vector @ end_vector

            else:
                end_vector = end_vector * self

        return end_vector


    #* 📝 ===== USEFUL METHODS; NOT MATHEMATICAL METHODS =====
    def __iter__(self) -> Iterator[Real]:
        return iter((self.x, self.y))


    def is_close(
        self,
        other: Vector2D,
        *,
        rel_tol: float = 1e-9,
        abs_tol: float = 0
    ) -> bool: 
        self.validate_vector2d(other)

        return (
            math.isclose(self.x, self.x, rel_tol=rel_tol, abs_tol=abs_tol)
            and 
            math.isclose(self.y, self.y, rel_tol=rel_tol, abs_tol=abs_tol)
        )


    def __eq__(self, value: object) -> bool:
        if not isinstance(value, Vector2D): 
            return False

        return self.is_close(value)


    def __bool__(self) -> bool:
        return isinstance(self.x, num.Real) and isinstance(self.y, num.Real)


    #* 📝 ===== MORE EXTRA METHODS =====

    def normalize(self) -> Vector2D:
        magnitude = self.magnitude

        if magnitude == 0:
            raise ValueError("Cannot normalize a zero vector!")

        return self / magnitude


    def cross(self, other: Vector2D) -> Real:
        self.validate_vector2d(other)

        return self.x * other.y - self.y * other.x 


    def rotate(self, angle: Real) -> Vector2D:      #? Unit: degrees (°)
        uf.real_validate()(angle, "angle")

        cos = uf.cosine(angle)
        sin = uf.sine(angle)

        return Vector2D(
            self.x * cos - self.y * sin,
            self.x * sin + self.y * cos
        )


    def distance_to(self, other: Vector2D) -> Real:
        return (other - self).magnitude