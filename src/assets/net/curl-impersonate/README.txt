curl-impersonate v2.4.2 — bundled network helper for Pixabay attribution
=======================================================================
Source: https://github.com/lexiforest/curl-impersonate
Release: v2.4.2 (2026-12-07)
Usage:   curl-impersonate --impersonate chrome131 <curl args...>

Credit Screen Builder uses this helper (via the panel's Node process) to
request Pixabay's public search JSON with a browser-consistent TLS/HTTP2
fingerprint, because Cloudflare challenges the system curl client.
The system curl / Node / fallback chain remains in place if the helper is
missing or fails.

Platform binaries:
  macos-arm64/curl-impersonate   (Mach-O arm64, adhoc linker-signed)
  macos-x64/curl-impersonate     (Mach-O x86_64)
  win-x64/curl-impersonate.exe
  win-arm64/curl-impersonate.exe

Licenses (upstream, see licenses/):
  curl-impersonate LICENSE (MIT), curl, BoringSSL, brotli, c-ares, nghttp2,
  nghttp3, ngtcp2, zlib, zstd.

SHA-256 (v2.4.2 archives as downloaded):
  arm64-macos    curl-impersonate -> ecded500ed068f9533529695f3728391a0cfebbbc584a05d0b6a59253bcc2787
  x86_64-macos   curl-impersonate -> 20b224297d082810b095f11ad01896aff8ecc4709ea35feb4c70ff2c69ee5664
  x86_64-win32   curl-impersonate.exe -> efe58f6cf7e7665e70ba6590594db3b661daa57c50d32a1feb256c6164a4c148
  arm64-win32    curl-impersonate.exe -> b96ccdb9ace52fd08a60ff02e7a4a38e22802b7b07ef617ee3907675a989ee5f
