const vscode = require("vscode");

const WEBSITE_URL =
    "https://mangosaber2026.github.io/GeometricalUniverse";

function activate(context) {

    const command = vscode.commands.registerCommand(
        "geometricalUniverse.openWebsite",
        async () => {

            await vscode.commands.executeCommand(
                "simpleBrowser.show",
                WEBSITE_URL
            );
        }
    );

    const button = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Left,
        100
    );

    button.text = "$(globe) GeometricalUniverse";
    button.tooltip = "Open the GeometricalUniverse website";
    button.command = "geometricalUniverse.openWebsite";

    button.show();

    context.subscriptions.push(command, button);
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};