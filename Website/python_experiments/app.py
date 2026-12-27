from flask import Flask, render_template_string, jsonify
from html import escape

app = Flask(__name__)

h1_ot = "<h1>"
h1_ct = "</h1>"

def h1(content: str, id: str | None = None, class_: str | None = None) -> str:

    attributes = ""

    if id is not None:
        attributes += f' id="{escape(id)}"'

    if class_ is not None:
        attributes += f' class="{escape(class_)}"'

    return f"<h1{attributes}>{escape(content)}{h1_ct}"


@app.route("/")
def home():
    return render_template_string("""
        <!DOCTYPE html>
        <html>
        <head>
            <title>GeometricalUniverse</title>
        </head>
        <body>
            <h1>Python + JavaScript Canvas</h1>

            <canvas
                id="myCanvas"
                width="640"
                height="360"
                style="border: 1px solid black;"
            ></canvas>

            <script>
                const canvas = document.getElementById("myCanvas");
                const ctx = canvas.getContext("2d");

                fetch("/api/wheel")
                    .then(response => response.json())
                    .then(wheel => {
                        ctx.beginPath();

                        ctx.arc(
                            wheel.x,
                            wheel.y,
                            wheel.radius,
                            0,
                            Math.PI * 2
                        );

                        ctx.fillStyle = "green";
                        ctx.fill();
                    });
            </script>
        </body>
        </html>
    """)


@app.route("/api/wheel")
def wheel_data():
    return jsonify(
        x=250,
        y=150,
        radius=45
    )


if __name__ == "__main__":
    app.run(debug=True)