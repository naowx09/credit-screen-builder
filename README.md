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
- **Pixabay attribution lookup** — **Audio Credit → Find attribution** searches Pixabay Music and Sound Effects and fills title, page URL, creator and Pixabay license; an optional **by** author line narrows results by uploader, results stream in per source with **Cancel** and a ~30 s budget, and pasting a Pixabay link, numeric track ID or MP3 filename looks up an exact item.
- **Workspace scroll controls** — a quiet borderless line under the composition header lets you switch **Auto / Static / Scroll** and step the scroll duration with **− / +** right in the workspace, without opening Edit Credit Settings. Static dims and disables the duration stepper, and static credits are vertically centred within the frame (up to a 5% padded max); the pencil dialog still holds the full composition settings.
- **Six themes** - Bright Space (default), Blueprint Paper (a light drafting-paper utility theme), high-contrast Deep Space, Windows 95 (a retro grey-and-navy bevel theme with classic block icons), Minecraft (dark dirt background, flat grey GUI, Minecraft-style font, pixel wordmark and official icons) and Animal Crossing (green grass-triangle splash with a wooden-sign clock logo, calmer dimmed parchment workspace with a faint doodle pattern, deep teal buttons, illustrated credit icons, Nunito font, looping letter-bounce splash button hover animation and background theme music with an always-visible note/mute toggle beside Settings in the header (and top-right on the splash)), switchable in the Settings menu → Appearance → Theme.
- **Quick Tour** - an 8-step illustrated walkthrough opens once on first launch and can be replayed anytime from **Settings → Quick Tour**.
- **In-app updates** - check for updates from the Settings menu; the signed package is downloaded, SHA-256 verified and saved to Downloads, then opened in the installer from the **Update Ready** dialog.

## Install

1. Quit After Effects.
2. Install [ZXP Installer](https://aescripts.com/learn/zxp-installer/) from aescripts.
3. Download the latest `CreditScreenBuilder-*.zxp` from the [Releases page](https://github.com/naowx09/credit-screen-builder/releases/latest).
4. Drag the downloaded `.zxp` file into ZXP Installer to install it.
5. Open After Effects, then choose **Window → Extensions → Credit Screen Builder**.

The same package works on both Windows and macOS. If the extension doesn't appear straight away, restart After Effects.

## Quick start

1. Open the After Effects project where you want the credits.
2. Open **Window → Extensions → Credit Screen Builder**.
3. Choose **New Credits** to start, or use **Load Credits** / the three-dot menu (**···**) to load an existing credit composition from After Effects.
4. Use the **+** button to add a Text Group, Audio, Image, Video or Written Work credit.
5. Click a credit card to edit it. Switch between Composer and Form views, hold Preview to check it, and drag cards to reorder them.
6. Pick a preset from the bookmark button when you want a head start.
7. Press **Build Credits** to create the After Effects composition. After edits, press **Update Credits** to refresh the same composition.
8. Open the sliders button at the top right for **Settings**: switch themes under Appearance, check for updates, or replay the **Quick Tour**.

## Requirements

- After Effects 2020 or newer (AEFT 17.0+, CEP/CSXS 9+)
- Windows or macOS
- Google Sans Flex (Light, Regular and Medium) installed and visible to After Effects. The font is bundled with the extension and the panel offers to install it if missing. Restart After Effects after installing the font.
- No extra runtime or package installation is required

## Updates

Credit Screen Builder checks the public GitHub release feed when the panel opens. If a newer version is available, a green update bar appears below the topbar with **Download update** and a dismiss **×**, and a yellow dot marks the topbar sliders button. You can also open **Settings → Check for Updates** to see the available version, read **What's New**, or choose **Update**.

Choosing **Update** re-checks the release feed, downloads the signed package over HTTPS, verifies its SHA-256 before saving anything, and saves the verified `.zxp` to your Downloads folder (or the system temp folder if Downloads is unavailable). An **Update Ready** dialog then offers **Open Installer**, **Show in Folder** and **Release Page**. Open the installer, then fully quit and reopen After Effects to finish updating - nothing is installed silently, and your current version keeps working until you install. If the download or checksum check fails, an **Update Failed** dialog lets you **Try Again** or visit the release page; nothing is saved on failure. After a verified download you can close the dialog and later reopen **Check for Updates** - it shows **Update ready** with **Install update**, which reopens the ready dialog without downloading again. If the downloaded `.zxp` was moved or deleted from Downloads in the meantime, the panel notices and falls back to **Update available** (**Download update**); choosing **Install update**, **Open Installer** or **Show in Folder** on a missing file opens **Update Failed** with **Try Again** to re-download (and **Release Page** / **Close**).

Updates are never forced: you can also download the latest package from the [Releases page](https://github.com/naowx09/credit-screen-builder/releases/latest) and install it normally.

## Credits

- **Google Sans Flex** — required typography for credit compositions, bundled under the SIL Open Font License (`src/assets/fonts/OFL.txt`).
- **Wordmark** — Soloist 1 (Regular) by Iconian Fonts — Daniel Zadorozny ([iconian.com](http://www.iconian.com/)). Converted to SVG outlines in theme variants (warm gold, blueprint ink, bright crawl gold, and Windows 95 white and navy); the font file is not bundled. Soloist is free for non-commercial use; commercial use requires a licence from Iconian Fonts. The Minecraft theme wordmark is a separate pre-rendered orange pixel PNG built with Silkscreen (SIL OFL). The Animal Crossing theme wordmarks are pre-rendered PNGs: the splash wooden-sign clock logo was extracted from a reference image generated with the pixelframe.design Animal Crossing logo font generator (supplied by the project author), and the flat brown topbar wordmark was rendered with that generator's `animal` webfont; no webfont file is bundled.
- **Minecraft Font** — by Idrees Hassan (SIL Open Font License 1.1, `src/assets/minecraft/Minecraft-OFL.txt`); an independent open-source rendition of the Minecraft UI typeface with no Mojang assets, used for the Minecraft theme's panel text.
- **Windows 95 theme icons** — the five Windows 95/98 block icons (Paint-Text, Loudspeaker, Imaging, Camcorder, Wordpad) are classic Microsoft artwork and remain © Microsoft Corporation. They are included for this project's internal-use distribution only; replace them with in-house artwork before any broader public or commercial redistribution.
- **Minecraft theme textures/icons** — the dirt texture and six block icons (Crafting Table, Oak Sign, Music Disc 13, Painting, Camera, Book and Quill) are Mojang/Microsoft artwork sourced from Minecraft Wiki (`src/assets/minecraft/`). They are included for this project's internal-use distribution only; replace them with in-house artwork before any broader public or commercial redistribution.
- **curl-impersonate v2.4.2** — by lexiforest ([github.com/lexiforest/curl-impersonate](https://github.com/lexiforest/curl-impersonate)), MIT/curl license with bundled BoringSSL/brotli/c-ares/nghttp2/nghttp3/ngtcp2/zlib/zstd notices (`src/assets/net/curl-impersonate/licenses/`). Bundled as a local network helper so Pixabay attribution requests carry a browser-consistent TLS/HTTP2 fingerprint; it makes no other network calls.
- **Nunito** — by Vernon Adams and contributors (SIL Open Font License 1.1, `src/assets/animalcrossing/fonts/OFL.txt`), bundled for the Animal Crossing theme body/UI text.
- **Animal Crossing theme music** — "Opening Theme" (`src/assets/animalcrossing/music/theme.mp3`) supplied by the project author from their local music library for personal use only; not for public redistribution or commercial use. Replace it with an original or licensed track before any public sharing.
- **Animal Crossing theme icons & patterns** — the credit icon tiles (`src/assets/animalcrossing/icon-*.svg`) and the parchment doodle pattern are original artwork drawn for this project; the green grass splash tile was cropped from the same generated reference image as the splash logo.

## Development

The panel is a CEP extension built with plain HTML, CSS and JavaScript. The After Effects bridge lives in `src/jsx/host.jsx`; the panel UI and styles are in `src/index.html`, `src/styles.css` and `src/index.js`.

- `src/` — extension source
- `release/latest.json` — public update manifest used by the in-app updater
- `docs/TEST_MATRIX.md` — smoke test checklist
- `docs/RELEASE_PROCESS.md` — release steps

For version history, see [Releases](https://github.com/naowx09/credit-screen-builder/releases).

MIT License. See `LICENSE`.
