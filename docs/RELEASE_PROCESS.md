# Release process

1. Build and validate the production extension source.
2. Package and timestamp-sign the extension with Adobe ZXPSignCmd.
3. Verify the ZXP signature with `ZXPSignCmd -verify ... -certinfo`.
4. Install that exact ZXP with Adobe UPIA and run the release smoke test.
5. Generate / verify the SHA-256 digest.
6. Commit source and metadata.
7. Tag the tested commit.
8. Create a GitHub Release using that tag.
9. Upload the exact signed and tested ZXP.
10. Update `release/latest.json` only to point to immutable published release assets.
11. Keep the previous stable release available for rollback.

Never commit the `.p12` signing certificate or its password.
