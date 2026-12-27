const path = require("path");

// Navigate from the generated Webpack configuration
// back to the Website directory.
const WEBSITE_ROOT = path.resolve(
    __dirname,
    "../../../../../"
);

config.resolve = config.resolve || {};

config.resolve.alias = {
    ...(config.resolve.alias || {}),

    "#jsuf": path.resolve(
        WEBSITE_ROOT,
        "JavaScript_UF/jsuf.js"
    ),

    "#jsturtle": path.resolve(
        WEBSITE_ROOT,
        "JSTurtle/js-turtle.js"
    ),

    "#visuals": path.resolve(
        WEBSITE_ROOT,
        "projects/jsturtle/visuals/index.js"
    )
};