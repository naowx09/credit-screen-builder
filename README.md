# Credit Screen Builder

Credit Screen Builder is an After Effects panel for building, editing, previewing and keeping credit compositions up to date.

Instead of laying out and maintaining credit text by hand, you build a structured credit document — Text Groups plus Audio, Image, Video and Written Work credits — and the panel creates or updates the After Effects composition for you.

## What it does

- **Managed Credit Compositions** — Build Credits creates an After Effects composition; Update Credits refreshes that same composition after edits.
- **Text Groups** — group related credit lines (Copyright, Header, Subheader, Body Text) with Light, Regular and Medium weights.
- **Credit blocks** — Audio, Image, Video and Written Work credits with friendly Composer and Form views.
- **Hold-to-preview** — press and hold Preview on a credit to see how it reads straight from the panel.
- **Presets and typography** — start quickly with presets; credit compositions use Google Sans Flex.
- **Reorder, duplicate and delete** — drag credit blocks and text items into place, duplicate them, or remove what you don't need.
- **JSON Save / Load** — back up or move a credit document as a JSON file from the three-dot document menu.
- **Two themes** — Bright Space (default) and high-contrast Deep Space, switchable in Settings → Appearance.
- **In-app updates** — check for updates from Settings; verified packages install from the panel.

## Install

1. Quit After Effects.
2. Download the latest `CreditScreenBuilder-*.zxp` from the [Releases page](https://github.com/naowx09/credit-screen-builder/releases/latest).
3. Double-click the downloaded package to install it.
4. Open After Effects, then choose **Window → Extensions → Credit Screen Builder**.

The same single package works on both Windows and macOS.

The package is signed with a local self-signed certificate (`CN=CreditScreenBuilder`), not an Adobe-trusted certificate. If After Effects refuses to load it, enable CEP debug mode, restart After Effects, and try again:

```sh
defaults write com.adobe.CSXS.11 PlayerDebugMode 1
defaults write com.adobe.CSXS.12 PlayerDebugMode 1
```

On older CEP versions, use `com.adobe.CSXS.9` or `com.adobe.CSXS.10` instead.

On macOS, if double-clicking does not install the package, use Adobe's Unified Plugin Installer Agent:

```sh
"/Library/Application Support/Adobe/Adobe Desktop Common/RemoteComponents/UPI/UnifiedPluginInstallerAgent/UnifiedPluginInstallerAgent.app/Contents/MacOS/UnifiedPluginInstallerAgent" --install "/path/to/CreditScreenBuilder-0.12.0.zxp"
```

## Quick start

1. Open the After Effects project where you want the credits.
2. Open **Window → Extensions → Credit Screen Builder**.
3. Choose **New Credits** to start, or use **Load Credits** / the three-dot menu (**···**) to load an existing credit composition from After Effects.
4. Use the **+** button to add a Text Group, Audio, Image, Video or Written Work credit.
5. Click a credit card to edit it. Switch between Composer and Form views, hold Preview to check it, and drag cards to reorder them.
6. Pick a preset from the bookmark button when you want a head start.
7. Press **Build Credits** to create the After Effects composition. After edits, press **Update Credits** to refresh the same composition.
8. Open the sliders button at the top right for **Settings**: switch themes under Appearance, or check for updates under Software.

## Requirements

- After Effects 2020 or newer (AEFT 17.0+, CEP/CSXS 9+)
- Windows or macOS
- Google Sans Flex (Light, Regular and Medium) installed and visible to After Effects. The font is bundled with the extension and the panel offers to install it if missing. Restart After Effects after installing the font.
- No extra runtime or package installation is required

## Updates

Credit Screen Builder checks the public GitHub release feed when the panel opens. If a newer version is available, a yellow dot appears on the topbar sliders button. Open **Settings → Check for Updates** to see the available version, read **What's New**, or choose **Update** — the signed package is downloaded from GitHub, checked against its SHA-256, and installed with Adobe's UPIA.

Updates are never forced: nothing installs until you choose Update. You can also download the latest package from the [Releases page](https://github.com/naowx09/credit-screen-builder/releases/latest) and install it normally.

## Credits

- **Google Sans Flex** — required typography for credit compositions, bundled under the SIL Open Font License (`src/assets/fonts/OFL.txt`).
- **Wordmark** — Soloist 1 (Regular) by Iconian Fonts — Daniel Zadorozny ([iconian.com](http://www.iconian.com/)). Converted to SVG outlines; the font file is not bundled. Soloist is free for non-commercial use; commercial use requires a licence from Iconian Fonts.

## Development

The panel is a CEP extension built with plain HTML, CSS and JavaScript. The After Effects bridge lives in `src/jsx/host.jsx`; the panel UI and styles are in `src/index.html`, `src/styles.css` and `src/index.js`.

- `src/` — extension source
- `release/latest.json` — public update manifest used by the in-app updater
- `docs/TEST_MATRIX.md` — smoke test checklist
- `docs/RELEASE_PROCESS.md` — release steps

For version history, see [Releases](https://github.com/naowx09/credit-screen-builder/releases).

MIT License. See `LICENSE`.
