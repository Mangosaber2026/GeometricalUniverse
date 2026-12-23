from collections.abc import Callable
from dataclasses import dataclass, field
import math
import numbers as num
from itertools import cycle
from time import perf_counter
import turtle as tl
from turtle import TurtleScreen, RawTurtle
from typing import TypedDict, NotRequired, Unpack, cast, Self

from vector_2d import Vector2D

import uf                                                   # pyright: ignore[reportMissingTypeStubs]


type Real = float | int
RealTuple = (float, int)

type RealType = Real | num.Real

type Validator = Callable[[Real, str], RealType]


class WheelOptions(TypedDict):
    mass: NotRequired[Real]

    radius: NotRequired[Real]

    center_x: NotRequired[Real]
    center_y: NotRequired[Real]

    angular_velocity: NotRequired[Real]

    heading: NotRequired[Real]

    dots: NotRequired[int]
    dots_colors: NotRequired[str | list[str]]
    dots_shapes: NotRequired[str | list[str]]
    dots_shapesize: NotRequired[Vector2D]

    spokes: NotRequired[int]
    spokes_pensize: NotRequired[int]
    spokes_color: NotRequired[str]



class Wheel:

    #* 📝 Conversion unit from Physics to Turtle Graphics
    pixels_per_meter: Real = 100        #? Note: 100 Turtle Graphics pixels -> 1 meter in real world

    #* 📝 ========== Configurations for the actual wheel ==========
    mass: Real = 1      #? Unit: kilograms (kg)

    radius: Real = 1      #? Unit: Unit: meters (m)

    #* 📝 Starting point of rotation.
    center_x: Real = 0      #? Unit: meters (m)
    center_y: Real = 0      #? Unit: meters (m)
    
    #* 📝 Acceleration on the axis perpendicular to the wheel facing 270°.
    acceleration_x: Real = 0        #? Unit: m/s²
    acceleration_y: Real = 0        #? Unit: m/s²

    angular_velocity: Real = -1     #? Unit: radians per second (rad/s)

    #* 📝 var > 0 --> forward acceleration, var < 0 --> backward acceleration, var = 0 --> constant velocity.
    applied_force: Real = 0     #? Unit: Newtons (N)

    total_work: Real = 0        #? Unit: Joules (J)

    heading: Real = 0       #? Unit: degrees (°), 0° -> East, 90° -> North

    dots: int = 50
    dots_colors: str | list[str] = "green"
    dots_shapes: str | list[str] = "circle"
    dots_shapesize: Vector2D = Vector2D(0.6, 0.6)     #? Unit: ratio to the original size

    spokes: int = 50
    spokes_pensize: int = 2     #? Unit: Turtle graphics pixels
    spokes_color: str = "red"

    wheel_frame: RawTurtle | None

    tl_dots: list[RawTurtle]
    tl_dots_angles: list[Real]      #? Unit: degrees (°)

    tl_spokes: list[RawTurtle]
    tl_spokes_angles: list[Real]        #? Unit: degrees (°)


    #* 📝 ========== Configurations for the turtle screen ==========

    screen: TurtleScreen | None = None
    right_edge: Real | None = None
    left_edge: Real | None = None
    top_edge: Real | None = None
    bottom_edge: Real | None = None

    def __init__(self, screen: TurtleScreen, **options: Unpack[WheelOptions]) -> None:

        if not isinstance(screen, TurtleScreen):                                            # pyright: ignore[reportUnnecessaryIsInstance]
            raise TypeError(
                "Supplied screen must be a turtle screen!"
            )
            
        self.screen = screen

        self.right_edge = screen.window_width() / (2 * self.pixels_per_meter)
        self.left_edge = - self.right_edge

        self.top_edge = screen.window_height() / (2 * self.pixels_per_meter)
        self.bottom_edge = - self.top_edge

        validations: tuple[tuple[str, tuple[Validator, ...]], ...] = (
            ("mass", (uf.Positive(),)),
            ("radius", (uf.Positive(),)),
            ("center_x", (uf.real_validate(),)),
            ("center_y", (uf.real_validate(),)),
            ("angular_velocity", (uf.real_validate(),)),
            ("dots", (uf.Positive(), uf.int_validate())),
            ("spokes", (uf.Positive(), uf.int_validate())),
            ("spokes_pensize", (uf.Positive(), uf.int_validate())),
            ("spokes_color", (uf.str_validate(),)),
            ("heading", (uf.real_validate(),))
        )

        for variable_name, validators in validations:
            if variable_name in options:

                variable = cast(RealType | str, options[variable_name])

                uf.ComboValidate(variable, variable_name)(
                    *validators
                )

                setattr(self, variable_name, variable)

        for variable_name in (
            "dots_colors",
            "dots_shapes"
        ):
            if variable_name in options:
                variable = options[variable_name]
                var_type = type(variable)

                if var_type in (str, list):
                    if var_type == list:
                        uf.SequenceValidate(str, ...)(value=variable, name=variable_name)                  # pyright: ignore[reportArgumentType]

                    setattr(self, variable_name, variable)

                else:
                    raise TypeError(
                        "Supplied dots colors must be a string or a list of strings!"
                    )

        dots_shapesize_name = "dots_shapesize"

        if dots_shapesize_name in options:
            shapesize = options[dots_shapesize_name]

            if not isinstance(shapesize, Vector2D):                 # pyright: ignore[reportUnnecessaryIsInstance]
                raise TypeError(
                    "Supplies dots shapesize must be a tuple of 2 floating point numbers!"
                )

            self.dots_shapesize = shapesize

        heading_name = "heading"

        if heading_name in options:
            self.heading = options[heading_name] % 360


        self.tl_dots = []
        self.tl_dots_angles = []

        self.tl_spokes = []
        self.tl_spokes_angles = []

        self.wheel_frame = None


    @property
    def position(self) -> Vector2D:
        return Vector2D(self.center_x, self.center_y)


    @property
    def moment_of_inertia(self) -> Real:
        return 0.5 * self.mass * self.radius**2


    @property
    def linear_velocity(self) -> Real:
        return -self.radius * self.angular_velocity


    @property
    def velocity_x(self) -> Real:       #? Unit: meters per second (m/s)
        return self.linear_velocity * uf.cosine(self.heading)


    @property
    def velocity_y(self) -> Real:       #? Unit: meters per second (m/s)
        return self.linear_velocity * uf.sine(self.heading)


    @property
    def velocity(self) -> Vector2D:
        return Vector2D(self.velocity_x, self.velocity_y)


    @velocity.setter
    def velocity(self, value: Vector2D) -> None:
        if not isinstance(value, Vector2D) or not value:                 # pyright: ignore[reportUnnecessaryIsInstance]
            raise TypeError("Value must be an instance of Vector2D!")

        speed = value.magnitude

        if speed != 0:
            self.heading = math.degrees(
                math.atan2(value.y, value.x)
            ) % 360

        self.angular_velocity = -speed / self.radius


    @property
    def linear_acceleration(self) -> Real:
        return self.applied_force / (
            self.mass + self.moment_of_inertia / self.radius**2
        )


    @property
    def angular_acceleration(self) -> Real:      #? Unit: rad/s²
        return -self.linear_acceleration / self.radius


    @property
    def translational_kinetic_energy(self) -> Real:     #? Unit: Joules (J)
        return 0.5 * self.mass * self.velocity.magnitude_squared


    @property
    def rotational_kinetic_energy(self) -> Real:     #? Unit: Joules (J)
        return 0.5 * self.moment_of_inertia * self.angular_velocity**2


    @property
    def kinetic_energy(self) -> Real:     #? Unit: Joules (J)
        return (
            self.translational_kinetic_energy +
            self.rotational_kinetic_energy
        )


    @property
    def power(self) -> Real:        #? Unit: watt (W)
        return self.applied_force * self.linear_velocity


    def create_wheel_frame(self) -> Self:
        if isinstance(self.wheel_frame, RawTurtle):
            return self

        outer_wheel = RawTurtle(self.screen)

        outer_wheel.hideturtle()
        outer_wheel.speed(0)
        outer_wheel.penup()

        self.wheel_frame = outer_wheel

        return self


    def create_dots(self) -> Self:
        if not isinstance(self.dots_colors, (str, list)):                                   # pyright: ignore[reportUnnecessaryIsInstance]
            raise TypeError(
                "Dots colors must be either a string or a list of strings!"
            )

        if isinstance(self.tl_dots, list):                                                  # pyright: ignore[reportUnnecessaryIsInstance]
            if self.tl_dots and all(isinstance(item, RawTurtle) for item in self.tl_dots):                  # pyright: ignore[reportUnnecessaryIsInstance]
                return self

        for variable, variable_name in zip((self.dots_colors, self.dots_shapes), ("dots colors", "dots shapes")):
            if isinstance(variable, list):
                uf.SequenceValidate(str, ...)(value=variable, name=variable_name)

                if len(variable) == 0:
                    raise uf.ConstraintError(
                        f"There must be at least one color string in the {variable_name} list!"
                    )

        colors = cycle(
            [self.dots_colors]
            if isinstance(self.dots_colors, str)
            else self.dots_colors
        )

        shapes = cycle(
            [self.dots_shapes]
            if isinstance(self.dots_shapes, str)
            else self.dots_shapes
        )

        for _ in range(self.dots):
            turtle = RawTurtle(self.screen)
            turtle.color(next(colors))
            turtle.shape(next(shapes))
            turtle.shapesize(self.dots_shapesize.x, self.dots_shapesize.y)
            turtle.penup()

            self.tl_dots.append(turtle)

        self.tl_dots_angles = [
            index * (360 / len(self.tl_dots))
            for index in range(len(self.tl_dots))
        ]

        return self


    def create_spokes(self) -> Self:

        if isinstance(self.tl_spokes, list):                                                    # pyright: ignore[reportUnnecessaryIsInstance]
            if self.tl_spokes and all(isinstance(item, RawTurtle) for item in self.tl_spokes):                     # pyright: ignore[reportUnnecessaryIsInstance]
                return self

        for index in range(self.spokes):
            turtle = RawTurtle(self.screen)

            turtle.hideturtle()
            turtle.speed(0)
            turtle.pensize(self.spokes_pensize)
            turtle.color(self.spokes_color)
            turtle.penup()

            self.tl_spokes.append(turtle)

            self.tl_spokes_angles.append(
                index * (360 / self.spokes)
            )

        return self


    def draw_wheel(self) -> Self:
        if not isinstance(self.wheel_frame, RawTurtle):
            raise TypeError(
                "The wheel frame is currently not supplied with a turtle instance!"
            )

        center_x_px = self.center_x * self.pixels_per_meter
        center_y_px = self.center_y * self.pixels_per_meter
        radius_px = self.radius * self.pixels_per_meter

        self.wheel_frame.clear()
        self.wheel_frame.penup()
        self.wheel_frame.goto(center_x_px, center_y_px - radius_px)
        self.wheel_frame.setheading(0)
        self.wheel_frame.pendown()
        self.wheel_frame.circle(self.radius)
        self.wheel_frame.penup()

        return self


    def _physics_update(self, physics_dt: Real) -> None:
        if not isinstance(self.screen, TurtleScreen):
            raise TypeError(
                "No turtle screen was found!"
            )

        if not (
            isinstance(self.right_edge, RealTuple) and
            isinstance(self.left_edge, RealTuple) and
            isinstance(self.top_edge, RealTuple) and
            isinstance(self.bottom_edge, RealTuple)
        ):
            raise TypeError(
                "Edges of the turtle screen could not be found!"
            )

        #* 📝 Calculate angular displacement over the physics timestep using a formula for uniform acceleration.
        angular_displacement = (
            self.angular_velocity * physics_dt
            + 0.5 * self.angular_acceleration * physics_dt**2
        )

        #* 📝 Update angular velocity.
        self.angular_velocity += self.angular_acceleration * physics_dt

        #* 📝 Rolling without slipping: linear displacement = -R * delta theta.
        distance = -self.radius * angular_displacement

        work_increment = self.applied_force * distance
        self.total_work += work_increment

        #* 📝 Move along the configured heading.
        self.center_x += distance * uf.cosine(self.heading)
        self.center_y += distance * uf.sine(self.heading)

        #* 📝 Wrap around both horizontal and vertical screen boundaries.
        if self.center_x + self.radius >= self.right_edge:

            if self.center_x + self.radius > self.right_edge:
                self.center_x = self.right_edge - self.radius

            self.heading = (180 - self.heading) % 360

        elif self.center_x - self.radius <= self.left_edge:

            if self.center_x - self.radius < self.left_edge:
                self.center_x = self.left_edge + self.radius 

            self.heading = (180 - self.heading) % 360

        if self.center_y + self.radius >= self.top_edge:

            if self.center_y + self.radius > self.top_edge:
                self.center_y = self.top_edge - self.radius

            self.heading = (-self.heading) % 360

        elif self.center_y - self.radius <= self.bottom_edge:

            if self.center_y - self.radius < self.bottom_edge:
                self.center_y = self.bottom_edge + self.radius
            
            self.heading = (-self.heading) % 360

        #* 📝 The turtle geometry uses degrees, while angular velocity uses radians/second.
        angular_displacement_degrees = math.degrees(angular_displacement)

        for index, angle in enumerate(self.tl_dots_angles):
            self.tl_dots_angles[index] = (
                angle + angular_displacement_degrees
            ) % 360

        for index, angle in enumerate(self.tl_spokes_angles):
            self.tl_spokes_angles[index] = (
                angle + angular_displacement_degrees
            ) % 360


    def _render(self) -> None:
        center_coor_px = self.position * self.pixels_per_meter
        radius_px = self.radius * self.pixels_per_meter

        for index, turtle in enumerate(self.tl_dots):
            angle = self.tl_dots_angles[index]

            xCoor = center_coor_px.x + radius_px * uf.cosine(angle)
            yCoor = center_coor_px.y + radius_px * uf.sine(angle)

            turtle.goto(xCoor, yCoor)

        for index, spoke in enumerate(self.tl_spokes):
            angle = self.tl_spokes_angles[index]

            xCoor = center_coor_px.x + radius_px * uf.cosine(angle)
            yCoor = center_coor_px.y + radius_px * uf.sine(angle)

            spoke.clear()
            spoke.penup()
            spoke.goto(center_coor_px.x, center_coor_px.y)
            spoke.pendown()
            spoke.goto(xCoor, yCoor)
            spoke.penup()

        self.draw_wheel()


    def _prepare(self) -> Self:

        self.create_wheel_frame()

        self.create_dots()

        self.create_spokes()

        self.draw_wheel()

        return self


    def time_of_impact(self, other: Wheel, dt: float) -> float | None:
        rel_pos = other.position - self.position
        rel_vel = self.relative_velocity(other)

        radius_sum = self.radius + other.radius

        a = rel_vel**2
        b = 2 * (rel_pos @ rel_vel)
        c = rel_pos**2 - radius_sum**2

        if c < 0:
            return None

        if c == 0:
            return 0.0 if b < 0 else None

        if a == 0 or b >= 0:
            return None

        discriminant = b**2 - 4 * a * c

        if discriminant < 0:
            return None

        t = (-b - math.sqrt(discriminant)) / (2 * a)

        return t if 0 <= t <= dt else None


    def penetration_depth(self, other: Wheel) -> Real:
        displacement = other.position - self.position

        return max(
            0.0, 
            self.radius + other.radius - displacement.magnitude
        )


    def collides_with(self, other: Wheel) -> bool:
        displacement = other.position - self.position

        return displacement.magnitude_squared <= (
            self.radius + other.radius
        )**2


    def collision_normal(self, other: Wheel) -> Vector2D | None:
        displacement = other.position - self.position

        if displacement.magnitude_squared == 0:
            return None

        return displacement.normalize()


    def relative_velocity(self, other: Wheel) -> Vector2D:
        return other.velocity - self.velocity



@dataclass
class Collision:
    wheel_a: Wheel
    wheel_b: Wheel

    normal_x: Real
    normal_y: Real

    contact_x: Real
    contact_y: Real



def create_wheel_list() -> list[Wheel]:
    return []

def create_collisions_list() -> list[tuple[Wheel, Wheel]]:
    return []

@dataclass
class WheelSimulation:
    screen: TurtleScreen

    #* 📝 Physics timestep.
    physics_dt: Real = 1 / 120      #? Unit: seconds (s)

    #* 📝 Rendering interval.
    render_interval: int = 16       #? Unit: miliseconds (ms)

    wheels: list[Wheel] = field(default_factory=create_wheel_list)

    collisions: list[tuple[Wheel, Wheel]] = field(default_factory=create_collisions_list, init=False)

    _running: bool = field(default=False, init=False, repr=False)

    _last_update_time: float = field(default=0.0, init=False, repr=False)       #? Unit: seconds (s)

    _accumulator: float = field(default=0.0, init=False, repr=False)

    def __post_init__(self) -> None:
        if not isinstance(self.screen, TurtleScreen):                                       # pyright: ignore[reportUnnecessaryIsInstance]
            raise TypeError("Supplied screen must be a turtle screen!")

        uf.ComboValidate(value=self.physics_dt, name="physics timestep")(
            uf.Positive(),
            uf.real_validate()
        )

        uf.ComboValidate(value=self.render_interval, name="render interval")(
            uf.Positive(),
            uf.int_validate()
        )

        for wheel in self.wheels:
            self._validate_wheel(wheel)

    def _validate_wheel(self, wheel: Wheel) -> None:
        if wheel.screen is not self.screen:
            raise ValueError("All wheels must share the simulation's turtle screen!")

    def add_wheel(self, wheel: Wheel) -> Self:
        self._validate_wheel(wheel)

        if wheel not in self.wheels:
            if self._running:
                wheel._prepare()                                                                        # pyright: ignore[reportPrivateUsage]
            self.wheels.append(wheel)

        return self

    def detect_collisions(self) -> list[tuple[Wheel, Wheel]]:
        colliders: list[tuple[Wheel, Wheel]] = []

        for index, wheel in enumerate(self.wheels):
            for other in self.wheels[index + 1:]:
                if wheel.collides_with(other):
                    colliders.append((wheel, other))

        return colliders

    def _physics_update(self) -> None:

        # 1. Update individual wheel physics.
        for wheel in self.wheels:
            wheel._physics_update(self.physics_dt)                  # pyright: ignore[reportPrivateUsage]

        # 2. Detect collisions between wheels.
        self.collisions = self.detect_collisions()

        # 3. Resolve every detected collision.
        for wheel_a, wheel_b in self.collisions:
            self.resolve_collision(
                wheel_a,
                wheel_b,
                restitution=1.0
            )

    def _render(self) -> None:
        for wheel in self.wheels:
            wheel._render()                                                                           # pyright: ignore[reportPrivateUsage]

        self.screen.update()

    def _animate_all(self) -> None:
        if not self._running:
            return

        current_time = perf_counter()
        elapsed_time = current_time - self._last_update_time
        self._last_update_time = current_time
        self._accumulator += elapsed_time

        #* 📝 Perform as many fixed physics updates as the elapsed time requires.
        while self._accumulator >= self.physics_dt:
            self._physics_update()
            self._accumulator -= self.physics_dt

        #* 📝 Render only once after all required physics updates have completed.
        self._render()
        self.screen.ontimer(self._animate_all, self.render_interval)

    def start(self) -> Self:
        if self._running:
            return self

        if not isinstance(self.wheels, list):              # pyright: ignore[reportUnnecessaryIsInstance]
            raise ValueError("At least one wheel must be added to the simulation!")

        if not all(isinstance(wheel_instance, Wheel) for wheel_instance in self.wheels):                # pyright: ignore[reportUnnecessaryIsInstance]
            raise TypeError("All items in the wheels list must be a Wheel instance")

        for wheel in self.wheels:
            wheel._prepare()                                                                            # pyright: ignore[reportPrivateUsage]

        self._render()
        self._running = True
        self._last_update_time = perf_counter()
        self.screen.ontimer(self._animate_all, self.render_interval)

        return self


    def calculate_impulse(
        self,
        wheel_a: Wheel,
        wheel_b: Wheel,
        restitution: float = 1
    ) -> float | None:
        uf.real_validate()(restitution, "restitution")
        
        if not 0 <= restitution <= 1:
            raise uf.ConstraintError("Supplied restitution must be between 0 and 1!")

        normal = wheel_a.collision_normal(wheel_b)

        if normal is None:
            return None

        relative_velocity = wheel_a.relative_velocity(wheel_b)
        normal_velocity = relative_velocity @ normal

        if normal_velocity >= 0:
            return 0.0

        inverse_m1 = 1 / wheel_a.mass
        inverse_m2 = 1 / wheel_b.mass

        return (
            -(1 + restitution) * normal_velocity
            / (inverse_m1 + inverse_m2)
        )


    def apply_impulse(
        self,
        wheel_a: Wheel,
        wheel_b: Wheel,
        impulse: float
    ) -> None:

        if impulse <= 0:
            return

        normal = wheel_a.collision_normal(wheel_b)

        if normal is None:
            return

        impulse_vector = normal * impulse

        wheel_a.velocity = wheel_a.velocity - impulse_vector / wheel_a.mass

        wheel_b.velocity = wheel_b.velocity + impulse_vector / wheel_b.mass


    def resolve_collision(
        self,
        wheel_a: Wheel,
        wheel_b: Wheel,
        restitution: float
    ) -> float | None:
        
        impulse = self.calculate_impulse(wheel_a, wheel_b, restitution)

        if impulse is None: return

        self.apply_impulse(wheel_a, wheel_b, impulse)

        return impulse
        


def demonstrate_wheels():
    screen = tl.Screen()

    screen.tracer(0)
    screen.getcanvas().winfo_toplevel().attributes("-fullscreen", True)                         # pyright: ignore[reportUnknownMemberType]
    screen.setup(1.0, 1.0)

    wheels: list[Wheel] = []

    wheels.extend([
        Wheel(screen=screen, radius=0.5, dots=80, spokes=12, heading=0,
        dots_colors=["dark green", "red"], mass=1),
        Wheel(screen=screen, radius=1, dots=80, spokes=12, center_y=2, angular_velocity=3, heading=200, dots_colors=["red", "orange", "blue"], mass=2),
        Wheel(screen=screen, radius=1.5, dots=100, spokes=12, center_y=-2, angular_velocity=6, heading=350, dots_colors=["cyan", "purple", "indigo"], mass=3),
        Wheel(screen=screen, radius=1.1, dots=80, spokes=12, center_y=-3, angular_velocity=9,
        heading=100, dots_colors=["pink", "red"], mass=1.1)
    ])

    simulation = WheelSimulation(screen=screen, physics_dt=1 / 120, render_interval=10, wheels=wheels)
    simulation.start()

    screen.mainloop()

demonstrate_wheels()