const { FusesPlugin } = require('@electron-forge/plugin-fuses');
const { FuseV1Options, FuseVersion } = require('@electron/fuses');
const path = require("node:path");


// Website directory.
const WEBSITE_ROOT = path.resolve(__dirname, "../..");


module.exports = {

    packagerConfig: {

        name: "GeometricalUniverse",

        executableName: "GeometricalUniverse",

        asar: true,

        // Copy the required website files directly into resources.
        extraResource: [

            path.join(WEBSITE_ROOT, "index.html"),
            path.join(WEBSITE_ROOT, "styles.css"),

            path.join(WEBSITE_ROOT, "JavaScript_UF"),
            path.join(WEBSITE_ROOT, "JSTurtle"),

            path.join(WEBSITE_ROOT, "shared_scripts"),
            path.join(WEBSITE_ROOT, "shared_styles"),
            path.join(WEBSITE_ROOT, "shared_imports"),

            path.join(WEBSITE_ROOT, "projects"),
            path.join(WEBSITE_ROOT, "assets")

        ]

    },

    rebuildConfig: {},

    makers: [

        {
            name: '@electron-forge/maker-squirrel',
            config: {
                authors: "Miah M. Sabiq",
                description: "GeometricalUniverse Desktop Application"
            }
        },

        {
            name: '@electron-forge/maker-zip',
            platforms: ['darwin'],
        },

        {
            name: '@electron-forge/maker-deb',
            config: {},
        },

        {
            name: '@electron-forge/maker-rpm',
            config: {},
        },

    ],

    plugins: [

        {
            name: '@electron-forge/plugin-auto-unpack-natives',
            config: {},
        },

        new FusesPlugin({

            version: FuseVersion.V1,

            [FuseV1Options.RunAsNode]: false,

            [FuseV1Options.EnableCookieEncryption]: true,

            [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,

            [FuseV1Options.EnableNodeCliInspectArguments]: false,

            [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,

            [FuseV1Options.OnlyLoadAppFromAsar]: true,

        }),

    ],

};