const { FusesPlugin } = require('@electron-forge/plugin-fuses');
const { FuseV1Options, FuseVersion } = require('@electron/fuses');
const path = require('path');

module.exports = {
  packagerConfig: {
    asar: true,
    // Explicitly set the directory to package
    dir: path.resolve(__dirname, 'out'),
    // Override the main entry point
    appBundleId: 'com.yourapp.app',
    executableName: 'app',
    // Fix the ignore pattern to NOT ignore the out directory
    ignore: [
      /^\/\.vscode/,
      /^\/src/,
      /^\/\.vite/,
      /^\/node_modules/,
      /^\/\.git/,
      /^\/\.forge/,
      /^\/out\/renderer/, // Only ignore renderer, not main
      /^\/\..+/,
      /vite\.config\.js/,
      /forge\.config\.js/,
      /package-lock\.json/,
      /yarn\.lock/,
      /README\.md/
    ]
  },
  rebuildConfig: {},
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {},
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