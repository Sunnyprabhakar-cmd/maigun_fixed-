# macOS Build Guide

This repo can produce a macOS `.app` and `.dmg`, but the actual macOS build must be run on a Mac.

## 1. Prepare the Mac

Install:
- Node.js 22 LTS
- Xcode Command Line Tools

Then in the project:

```bash
npm run setup
```

That installs the root Electron app dependencies and the backend build dependencies used by the desktop app.

If you copied the repo from another machine, do not reuse that machine's `node_modules`. `npm run setup` uses clean installs, which is what you want on the Mac.

## 2. Build a Local Installable Mac App

For Apple Silicon + Intel in one universal build:

```bash
npm run dist:mac:universal
```

Or build for a specific architecture:

```bash
npm run dist:mac:arm64
npm run dist:mac:x64
```

Artifacts are written to:

```text
release/
```

Typical outputs:
- `Maigun Campaign Studio-0.1.0-universal.dmg`
- `Maigun Campaign Studio-0.1.0-universal-mac.zip`

## 3. First Launch Behavior

If you build without Apple signing credentials, the app is still usable for personal/local installs, but macOS Gatekeeper may require:

1. Right-click the app
2. Click `Open`
3. Confirm the warning once

After that, double-click launches normally on that machine.

## 4. For Truly Smooth Double-Click Distribution

If you want to send the app to other Mac users and have it open like a normal Mac app without the “unidentified developer” warning, you need:

- An Apple Developer account
- A Developer ID Application certificate installed in Keychain
- Notarization credentials set in the shell before building

Required environment variables:

```bash
export APPLE_ID="you@example.com"
export APPLE_APP_SPECIFIC_PASSWORD="xxxx-xxxx-xxxx-xxxx"
export APPLE_TEAM_ID="TEAMID1234"
```

Then run:

```bash
npm run dist:mac:universal
```

The repo is already configured to notarize automatically when those variables are present.

## 5. Optional App Icon

If you want a custom macOS app icon:

1. Put a `1024x1024` PNG at `build/icon.png`
2. On the Mac, run:

```bash
bash scripts/make-macos-icon.sh
```

That generates `build/icon.icns`, which Electron Builder will pick up automatically.

If you skip this, Electron Builder will use the default Electron icon.

## 6. What the Packaged App Needs

The packaged Electron app stores its local data under the user's macOS app data directory automatically.

The optional hosted backend features are separate from the packaged desktop app:
- Local campaign editing and local sending work inside the app
- Hosted sync/webhook analytics still depend on your backend/API setup
