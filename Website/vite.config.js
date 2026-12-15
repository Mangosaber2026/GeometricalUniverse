import { defineConfig } from "vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const WEBSITE_ROOT = fileURLToPath(
    new URL(".", import.meta.url)
);

const JSUF = resolve(
    WEBSITE_ROOT,
    "JavaScript_UF/jsuf.js"
);

const JSTURTLE = resolve(
    WEBSITE_ROOT,
    "JSTurtle/js-turtle.js"
);

const VISUALS = resolve(
    WEBSITE_ROOT,
    "projects/jsturtle/visuals/index.js"
);

export default defineConfig({

    root: WEBSITE_ROOT,

    base: "/GeometricalUniverse/",

    resolve: {
        alias: {
            "#jsuf": JSUF,
            "#jsturtle": JSTURTLE,
            "#visuals": VISUALS,
        }
    },

    input: {
        main: resolve(
            WEBSITE_ROOT,
            "index.html"
        ),

        geometricaldomination: resolve(
            WEBSITE_ROOT,
            "projects/geometricaldomination/index.html"
        ),

        canvasplayground: resolve(
            WEBSITE_ROOT,
            "projects/jsturtle/canvas-playground.html"
        )
    },

    build: {
        outDir: "dist"
    },

    resolve: {
        tsconfigPaths: true
    }
});