from turtle import TurtleScreen
from typing import TypedDict, NotRequired, Unpack
from wheel import Real, Validator, WheelOptions, Wheel
import uf                                                                                           # pyright: ignore[reportMissingTypeStubs]


class CarOptions(TypedDict):
    length: NotRequired[Real]
    height: NotRequired[Real]

    wheelOptions: NotRequired[WheelOptions]

    dt: NotRequired[int]

class Car:
    #* 📝 ========== Car frame specific configurations ========== 
    length: Real = 500

    height: Real = 250

    #* 📝 ========== Wheel specific configurations ==========
    front_wheel: Wheel

    rear_wheel: Wheel

    wheel_configs: dict[str, Real | str] = {
        "radius": 100,
        
    } 

    #* 📝 ========== Rendering specific configurations ==========
    dt: int

    def __init__(self, screen: TurtleScreen, **options: Unpack[CarOptions]) -> None:
        if not isinstance(screen, TurtleScreen):                                                # pyright: ignore[reportUnnecessaryIsInstance]
            raise TypeError(
                "Supplied screen must be a turtle screen!"
            )

        validations: tuple[tuple[str, tuple[Validator, ...]], ...] = (
            ("length", (uf.Positive(),)),
            ("height", (uf.Positive(),)),
            ("dt", (uf.Positive(), uf.int_validate())),
        )

        for variable_name, validators in validations:
            if variable_name in options:

                variable = options[variable_name]

                uf.ComboValidate(variable, variable_name)(
                    *validators
                )

                setattr(self, variable_name, variable)