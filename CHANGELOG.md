# Changelog

## 0.13.0 - 2026-12-18
- Added a third **Settings → Appearance → Theme** option: **Blueprint Paper**, a light utility theme built for comfortable credit work — warm drafting-paper canvas (`#E9E4D6`) with a faint 24px blueprint grid, ink-blue headers/kickers (`#175E8D` / `#2A75A6`) and primary buttons (`#1F6FA8`) with cream text, deep navy body text, darkened coloured-pencil type accents, soft light-theme shadows and backdrops, light native controls (`color-scheme: light`), dark select chevrons and a blueprint-blue wordmark variant (`assets/wordmark-blueprint.svg`). Bright Space remains the default theme; theme choice still applies instantly and persists in `csb.theme`.

## 0.12.0 - 2026-12-16
- Replaced the icon + title lockup with a Soloist 1 (Regular) outlined wordmark in the topbar and on the splash screen.
- Introduced a Star Wars-inspired warm-dark theme system with two themes:
  - **Bright Space** (new default) — lifted warm slate surfaces, soft gold accent (`#e8c95c`), warm off-white text, and distinct per-type accents — Text Group violet (`#c0a9ff`), Audio orchid (`#efa1e0`), Image aqua (`#6bdbca`), Video blue (`#82bdff`), Written Work peach (`#f6a58f`).
  - **Deep Space** (optional high-contrast alternate) — near-black surfaces, pure white text, brighter crawl yellow (`#ffe81f`), Star Wars blue headers/kickers (`#58b7ff` / `#9ad3ff`), vivid console-style type icons — violet (`#b58cff`), magenta (`#ff6ad9`), electric aqua (`#24e8ce`), electric blue (`#4aa3ff`), orange (`#ff9a4a`) — and a brighter crawl-gold wordmark variant (`assets/wordmark-hc.svg`).
- Added **Settings → Appearance → Theme**; the theme applies instantly and is remembered as a panel preference (localStorage `csb.theme`), not stored in credit JSON.
- Standardised the interface to a four-step type scale (15 / 12 / 10 / 9) and a shared header grid for workspace, credit editor and Text Group headers.
- Aligned Text Group item cards with workspace credit cards at 52px (same 50px inner head and title/subtitle position) so card heights no longer shrink or jump when entering or leaving a Text Group; workspace, editor and Text Group header rows stay 52px. Only an expanded text item grows while its edit body is open.
- Removed the view-slide navigation animation so moving between workspace, credit editors and Text Groups swaps cleanly without the fast slide, jerk or transient horizontal shift.
- Fixed drag/reorder regressions from the redesign: dragged source cards leave list flow cleanly (no invisible 52px slot), and both the floating follower and "Drop here" placeholder match the 52px card height. Also fixed the expanded Text Group editor's top padding below the divider and kept the Weight select contained inside its toolbar above the textarea.
- Reworked the workspace header: flat (no outer card outline), status dot plus composition meta, and a three-dot document menu for New Credit, Load Credit…, Save JSON… and Load JSON…. The old load-arrow and new-credit plus buttons were removed.
- Dissolved the Advanced dialog: JSON actions moved into the document menu; Version, Check for Updates, update status and verified Update moved into Settings, opened from the new topbar sliders button. An available update is indicated only by a dot on that button.
- Replaced the editor and Text Group back arrows with borderless chevrons aligned to the shared header grid.
- Added a soft-gold header highlight flash when a credit document is created, loaded from After Effects, or loaded from JSON; honours reduced motion.
- Consolidated release packaging to a single signed platform-neutral `CreditScreenBuilder-0.12.0.zxp` for Windows and macOS. The update manifest keeps both platform keys pointing at the same asset and SHA-256.

## 0.11.2 - 2026-12-14
- Default typography moved to Google Sans Flex Light, Regular and Medium.
- Added tracking 20 and revised 32 / 48 / 32 / 26 / 26 size hierarchy.
- Replaced the Bold toggle with explicit Light / Regular / Medium weight selection.
- Added legacy `bold` migration while preserving schema 5 compatibility.
- Moved Typography into a collapsed Advanced disclosure.
- Build and Update are blocked when required Google Sans Flex faces are missing.
- Bundled the Google Sans Flex variable TTF and OFL licence; missing-font users are offered the system font installer before Build or Update can proceed.
- Fixed portable JSON validation for Image, Video and Written Work credit blocks.
- Windows and macOS font-install flows have been runtime-tested.
- Added a blank line before "All rights reserved" without changing copyright wording.

## 0.11.0 - 2026-12-08

First signed production release.

### Highlights
- Structured Credit Screen Builder workflow for Adobe After Effects
- Managed composition Build / Update / Load flows
- Text Group, Audio, Image, Video and Written Work credits
- Presets, Composer/Form modes and hold Preview
- JSON Save / Load
- Drag/reorder and duplicated-composition support
- Production version promoted from stabilized B0154
