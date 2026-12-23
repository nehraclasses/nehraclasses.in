# Website maintenance — 2027

- Secured the Gemini proxy: server-side key configuration, POST-only API, TLS verification, bounded request size, fixed server instructions, generic upstream errors and connection timeout.
- Made AI rate limiting concurrency-safe with file locking and keyed IP hashes.
- Stopped trusting spoofable forwarded-IP headers by default.
- Changed visitor IP hashes to HMAC with a private persisted secret; removed committed visitor-hash data.
- Added Apache access restrictions for configuration and runtime files, plus baseline security headers.
- Removed persistence of personal Gemini API keys in browser localStorage.
- Restricted download links to HTTPS and synchronized `downloads.json` with the embedded fallback.
- Kept advertised NehraXterm version at v0.3.0 because only v0.3.0 release binaries are present; v0.4.0 is not advertised without actual artifacts.
- Updated copyright/footer year to 2027.

## Not fully addressed

A strict CSP needs migration of inline scripts/styles. The PHP endpoints need testing on the actual hosting provider, and rate-limit/visitor storage is still file-based due to the repository's shared-hosting design. The public v0.3.0 binaries and signatures were not rebuilt or re-signed.

## Layout, linter and SEO fixes (2026-12-23)

- Fixed the header hiding Student login, language and dark-mode buttons on laptop screens.
- Fixed sideways page scroll on phones in the Lab Tools section.
- YAML/Kubernetes linter now uses a real parser (js-yaml 4.3.3, MIT, in `vendor/`) and checks required Kubernetes fields.
- Added robots.txt, sitemap.xml, canonical URL, structured data and a 1200x630 sharing banner.
- Synced the embedded download fallback in index.html with downloads.json.
- Readable text on green buttons on hover; AI and WhatsApp floating buttons are now small round icons so they no longer cover content.
