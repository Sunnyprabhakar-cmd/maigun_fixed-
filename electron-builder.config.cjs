const fs = require('node:fs')
const path = require('node:path')

const macIconPath = path.join(__dirname, 'build', 'icon.icns')

/** @type {import('electron-builder').Configuration} */
const config = {
  appId: 'com.maigun.studio',
  productName: 'Maigun Campaign Studio',
  directories: {
    output: 'release',
    buildResources: 'build'
  },
  files: [
    'dist/**/*',
    'src/shared/social-icons/**/*',
    'package.json'
  ],
  extraMetadata: {
    main: 'dist/main/main.cjs'
  },
  asar: true,
  npmRebuild: false,
  publish: null,
  mac: {
    category: 'public.app-category.business',
    target: [
      { target: 'dmg', arch: ['universal'] },
      { target: 'zip', arch: ['universal'] }
    ],
    artifactName: '${productName}-${version}-${arch}.${ext}',
    hardenedRuntime: true,
    gatekeeperAssess: false,
    entitlements: 'build/entitlements.mac.plist',
    entitlementsInherit: 'build/entitlements.mac.plist'
  },
  dmg: {
    writeUpdateInfo: false
  },
  afterSign: 'scripts/notarize.cjs'
}

if (fs.existsSync(macIconPath)) {
  config.mac.icon = 'build/icon.icns'
}

module.exports = config
