# Changelog

## 0.11.2 DEV
- Default typography moved to Google Sans Flex Light, Regular and Medium.
- Added tracking 20 and revised 32 / 48 / 32 / 26 / 26 size hierarchy.
- Replaced the Bold toggle with explicit Light / Regular / Medium weight selection.
- Added legacy `bold` migration while preserving schema 5 compatibility.
- Moved Typography into a collapsed Advanced disclosure.
- Build and Update are blocked when required Google Sans Flex faces are missing.
- Bundled the Google Sans Flex variable TTF and OFL licence; missing-font users are offered the system font installer before Build or Update can proceed.
- Fixed portable JSON validation for Image, Video and Written Work credit blocks.
- Windows font-install flow has been runtime-tested; macOS font-launch support is implemented but runtime validation is pending.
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
