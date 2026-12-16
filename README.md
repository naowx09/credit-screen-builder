# Credit Screen Builder

Credit Screen Builder is a CEP extension for Adobe After Effects for building, editing, previewing and maintaining structured credit compositions.

## Current release

**0.12.0** — current release. One signed, platform-neutral package for Windows and macOS.

## Install

1. Download `CreditScreenBuilder-0.12.0.zxp` from the GitHub Releases page.
2. Install the signed ZXP using Adobe Creative Cloud's Unified Plugin Installer Agent (UPIA) or a compatible ZXP installer.
3. Restart Adobe After Effects.
4. Open **Credit Screen Builder** from the Extensions menu.

## Features

- Managed After Effects credit compositions with safe Build / Update workflows
- Text Groups plus Audio, Image, Video and Written Work credits
- Composer and Form editing modes
- Presets and press-and-hold Preview
- Drag/reorder workflows
- JSON Save / Load portability, grouped into the document menu
- Composition duplication support
- Cross-platform custom tooltips
- Star Wars-inspired interface with the Soloist 1 wordmark and two themes selectable in Settings → Appearance:
  - **Bright Space** (default) — lifted warm slate, soft gold accent
  - **Deep Space** — high-contrast alternate with white text, crawl-yellow accent, blue headers and vivid type icons
- Three-dot document menu for New Credit, Load Credit…, Save JSON… and Load JSON…
- Settings dialog with Software version, Check for Updates, update status and verified installation
- Soft-gold header highlight when a document is created or loaded
- Instant, animation-free navigation with consistent 52px cards across workspace and Text Group views

## Updates

Release packages are published through GitHub Releases. The public update manifest lives at:

`https://raw.githubusercontent.com/naowx09/credit-screen-builder/main/release/latest.json`

The manifest keeps both `platforms.windows` and `platforms.macos` keys for compatibility. Both point at the same single `CreditScreenBuilder-<version>.zxp` asset and SHA-256 checksum for each release.

## License

MIT License. See `LICENSE`.

## Typography

0.12.0 uses Google Sans Flex Light, Regular and Medium for credit compositions. The required font must be installed and visible to After Effects before Build or Update.

The interface uses the system UI font with a four-step scale (15 / 12 / 10 / 9 px). The Credit Screen Builder wordmark is outlined from Soloist 1 (Regular) by Iconian Fonts — Daniel Zadorozny, iconian.com. Bright Space uses the standard outlined gold (`assets/wordmark.svg`); Deep Space uses a brighter crawl-gold variant (`assets/wordmark-hc.svg`). Only the outlined artwork is bundled; the font file is not included in the extension. Soloist is free for non-commercial use; commercial use requires a licence from Iconian Fonts.
