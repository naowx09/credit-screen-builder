# Changelog

## 0.15.0 - 2026-12-18
- **Load Credits chooser:** `Load Credit…` (document menu and splash) now opens a **Load Credits** dialog listing every Credit Screen Builder composition in the project — comp name, block count, format and frame rate, with a **Loaded** badge on the composition currently open in the panel and a composition count in the title. The list scrolls within the dialog (height adapts to short panels so Cancel / Load stay visible). Select a row and press **Load** (or double-click) to switch; an unsaved document prompts once with **Keep Editing / Discard & Load** before switching. Loading a comp also selects and opens it in After Effects. If another credit composition is already selected in AE it still loads directly without the dialog; with no credit comps in the project the dialog shows an empty-state message.
- **Done vs Back in credit editors and Text Group:** **Done** keeps the changes and returns to the workspace; **Back** leaves without keeping changes. If anything changed in that editor/Text Group session, Back shows a short **Unsaved changes** prompt — *"Discard changes to this credit?"* (or *"…to this Text Group?"*) with **Keep editing** / **Discard**. Discard reverts only that credit or Text Group to its state when opened and restores the document's previous unsaved state, leaving other unsaved changes alone; unchanged sessions leave without a prompt.
- **Content-first primary actions:** Build/Update Credits in the workspace and Done in the credit editor and Text Group now sit directly under the last entry instead of being pushed to the bottom of the panel. When the content grows taller than the panel the bar sticks to the bottom while scrolling (opaque theme-matched bar with a soft top fade) and settles back under the content at the end. Drag-reorder passes through the bar. `.app` uses `overflow-x: clip` so sticky positioning works without becoming a scroll container.

## 0.14.0 - 2026-12-18
- Added a fourth **Settings → Appearance → Theme** option: **Windows 95**, a retro grey-and-navy theme — classic silver window face (`#C0C0C0`), navy `#000080` title bar/topbar with the white wordmark variant, navy headings/kickers and primary buttons, white sunken inputs and composers, raised/sunken 3D bevels (`#FFFFFF` / `#808080` / `#000000`), square corners, Tahoma font stack, navy document-menu selection, pale-yellow tooltip/error toast, grey raised dialog boxes, 36 px bevel icon tiles holding pixel-doubled 32 px classic Windows 95 block icons (Paint-Text "A", Loudspeaker, Imaging, Camcorder, Wordpad), bright 95-style type accents and the navy wordmark variant on the grey splash screen. Bright Space remains the default; theme choice still applies instantly and persists in `csb.theme`.
- Deep Space now uses a crawl-gold **outline** wordmark (`assets/wordmark-hc-outline.svg` — the Soloist outlines stroked with `fill:none`, `stroke:#ffe81f`, `stroke-width:60`, `stroke-linejoin:round`) in the topbar and on the splash screen; the previous filled variant `assets/wordmark-hc.svg` remains in assets as a fallback.
- Deep Space primary buttons (New Credits, Build/Update Credits, Done, Create, Keep Editing, Update, Install Font) are now softer **outline crawl-gold buttons** — transparent fill, 1 px `#ffe81f` border and `#ffe81f` text, with a soft 10% yellow hover tint and brighter `#fff16b` border/text — instead of solid yellow slabs.
- Wordmarks are now resolved per location (topbar/splash) so a theme can pair two variants; Bright Space and Blueprint Paper keep their single wordmark and Windows 95 pairs white topbar + navy splash.
- Block cards, Text Group cards and the type scale (15 / 12 / 10 / 9) are unchanged in every theme; the Windows 95 icons are used for the five block types while utility glyphs stay clean dark marks.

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
