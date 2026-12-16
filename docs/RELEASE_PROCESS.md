# Release process

1. Build and validate the production extension source.
2. Confirm the version matches in `src/CSXS/manifest.xml` (bundle + extension), `src/index.js` and `src/jsx/host.jsx`.
3. Stage the whole `src/` folder once, including `assets/wordmark.svg` and `assets/fonts/`.
4. Package and timestamp-sign **one** platform-neutral `CreditScreenBuilder-<version>.zxp` with Adobe `ZXPSignCmd`.
5. Verify that single ZXP signature with `ZXPSignCmd -verify ... -certinfo`.
6. Install that exact ZXP with Adobe UPIA and run the release smoke test on macOS and on Windows.
7. Generate and verify the single SHA-256 digest.
8. Commit source and metadata.
9. Tag the tested commit.
10. Create a GitHub Release using that tag and upload the single signed ZXP, its checksum file and release notes.
11. Update `release/latest.json` only to point at immutable published release assets. Keep both `platforms.windows` and `platforms.macos` entries; both must point at the **same** single ZXP URL and SHA-256. Existing clients read `platforms.<os>`, and one package installs on both operating systems.
12. Keep the previous stable release available for rollback.

Never commit the `.p12` signing certificate or its password.

## Windows and macOS testing

A single package does not remove the need to test both platforms. Run the smoke test on macOS and Windows before publishing; a Windows smoke test must use the exact published package, not only a development folder.
