const {
    app,
    BrowserWindow,
    protocol,
    net,
    shell
} = require("electron");

const path = require("node:path");
const fs = require("node:fs/promises");
const { pathToFileURL } = require("node:url");


if (require("electron-squirrel-startup")) {
    app.quit();
}


// ============================================================
// CONFIGURATION
// ============================================================

// Website directory.
const WEBSITE_ROOT = app.isPackaged
    ? process.resourcesPath
    : path.resolve(__dirname, "../..");

// Application URL.
const APP_URL = "app://geometricaluniverse/";


// ============================================================
// PROTOCOL REGISTRATION
// ============================================================

// Register the custom application protocol.
// This MUST happen before app.whenReady().

protocol.registerSchemesAsPrivileged([
    {
        scheme: "app",

        privileges: {
            standard: true,
            secure: true,
            supportFetchAPI: true
        }
    }
]);


// ============================================================
// WEBSITE RESOURCE HANDLING
// ============================================================

async function handleWebsiteRequest(request) {

    try {

        const { hostname, pathname: rawPath } = new URL(request.url);

        if (hostname !== "geometricaluniverse") {
            return new Response("Not Found", { status: 404 });
        }

        if (request.method !== "GET" && request.method !== "HEAD") {
            return new Response("Method Not Allowed", { status: 405 });
        }


        // Decode the requested pathname.
        let pathname;

        try {
            pathname = decodeURIComponent(rawPath);
        } catch {
            return new Response("Invalid URL", { status: 400 });
        }


        // Support the former GitHub Pages base path.
        const githubPagesPrefix = "/GeometricalUniverse";

        if (
            pathname === githubPagesPrefix ||
            pathname.startsWith(`${githubPagesPrefix}/`)
        ) {
            pathname = pathname.slice(githubPagesPrefix.length) || "/";
        }


        // Resolve the requested file.
        const relativePath = pathname.replace(/^\/+/, "");

        let filePath = path.resolve(
            WEBSITE_ROOT,
            relativePath
        );


        // Prevent directory traversal.
        const relativeToRoot = path.relative(
            WEBSITE_ROOT,
            filePath
        );

        const escapesRoot =
            relativeToRoot === ".." ||
            relativeToRoot.startsWith(`..${path.sep}`) ||
            path.isAbsolute(relativeToRoot);

        if (escapesRoot) {
            return new Response("Forbidden", { status: 403 });
        }


        // Resolve directory requests to index.html.
        let stats = await fs.stat(filePath).catch(() => null);

        if (stats?.isDirectory()) {

            filePath = path.join(filePath, "index.html");

            stats = await fs.stat(filePath).catch(() => null);

        }


        // Verify that the requested file exists.
        if (!stats?.isFile()) {

            console.error("FILE NOT FOUND:", filePath);

            return new Response("File Not Found", { status: 404 });

        }


        if (request.method === "HEAD") {
            return new Response(null, { status: 200 });
        }


        // Serve the actual website resource.
        return await net.fetch(
            pathToFileURL(filePath).href
        );

    } catch (error) {

        console.error("PROTOCOL ERROR:", error);

        return new Response(
            "Internal Server Error",
            { status: 500 }
        );

    }
}


// ============================================================
// WINDOW CONFIGURATION
// ============================================================

function configureWindow(window) {

    // Display the window only after its contents are ready.
    window.once("ready-to-show", () => {

        if (window.isDestroyed()) return;

        window.maximize();
        window.show();

    });


    // Handle links opening new windows.
    window.webContents.setWindowOpenHandler(({ url }) => {

        let parsedURL;

        try {
            parsedURL = new URL(url);
        } catch {
            return { action: "deny" };
        }


        // Allow internal application windows.
        if (
            parsedURL.protocol === "app:" &&
            parsedURL.hostname === "geometricaluniverse"
        ) {

            return {
                action: "allow",

                overrideBrowserWindowOptions: {

                    width: 1440,
                    height: 900,

                    minWidth: 900,
                    minHeight: 600,

                    show: false,

                    title: "GeometricalUniverse",

                    webPreferences: {
                        contextIsolation: true,
                        nodeIntegration: false,
                        sandbox: true
                    }

                }
            };
        }


        // Open external HTTP/HTTPS links in the default browser.
        if (
            parsedURL.protocol === "https:" ||
            parsedURL.protocol === "http:"
        ) {

            shell.openExternal(parsedURL.href).catch(console.error);

        }

        return { action: "deny" };

    });


    // Configure newly created application windows as well.
    window.webContents.on("did-create-window", (childWindow) => {
        configureWindow(childWindow);
    });


    // Prevent external websites from replacing the application.
    window.webContents.on("will-navigate", (event, navigationURL) => {

        let parsedURL;

        try {
            parsedURL = new URL(navigationURL);
        } catch {
            event.preventDefault();
            return;
        }

        const isInternal =
            parsedURL.protocol === "app:" &&
            parsedURL.hostname === "geometricaluniverse";

        if (!isInternal) {

            event.preventDefault();

            if (
                parsedURL.protocol === "https:" ||
                parsedURL.protocol === "http:"
            ) {
                shell.openExternal(parsedURL.href).catch(console.error);
            }

        }

    });

}


// ============================================================
// WINDOW CREATION
// ============================================================

function createWindow() {

    const window = new BrowserWindow({

        width: 1440,
        height: 900,

        minWidth: 900,
        minHeight: 600,

        title: "GeometricalUniverse",

        show: false,

        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true
        }

    });


    // Configure window behaviour.
    configureWindow(window);


    // Load the actual website.
    window.loadURL(APP_URL).catch(error => {
        console.error("WEBSITE LOADING FAILED:", error);
    });

}


// ============================================================
// APPLICATION INITIALIZATION
// ============================================================

app.whenReady().then(() => {

    // Register the website resource handler.
    protocol.handle("app", handleWebsiteRequest);


    // Create the main application window.
    createWindow();


    // macOS window activation behaviour.
    app.on("activate", () => {

        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }

    });

}).catch(error => {
    console.error("APPLICATION INITIALIZATION FAILED:", error);
});


// ============================================================
// APPLICATION SHUTDOWN
// ============================================================

app.on("window-all-closed", () => {

    if (process.platform !== "darwin") {
        app.quit();
    }

});