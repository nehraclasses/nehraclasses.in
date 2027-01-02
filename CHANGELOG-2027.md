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

## Shorter home page, new pages and Cloudflare support (2026-12-23)

- Home page: new section order, six menu links, one About section, one FAQ list.
- Course cards show portal prices. YouTube courses say what is live and what needs a membership.
- Reviews are named and quoted word for word from the learning portal. Removed the 99% figure and the visit count in the hero.
- New pages in English and Hindi: courses, four lab tools, Nehra Xterm. The Hindi site is at /hi/.
- `node tools/build.mjs` builds the site into `dist/`. `functions/` replaces ai.php and counter.php on Cloudflare Pages.

## NehraXterm Pro (2026-12-27)

- Home page: a card each for NehraXterm Pro and NehraXterm. The name or logo opens the versions and downloads of that app.
- New page `/pro/` in English and Hindi with features, comparison, price and buying with Razorpay.
- Downloads and Install show NehraXterm Pro first. Its versions come from `downloads-pro.json`, its DNF repository from `rpm/pro/`; both are written by the release of Pro.
- Refund policy for courses, software and apps. Privacy policy and FAQ cover Pro.
- The name is written NehraXterm everywhere.
- Install page: a demo video each for NehraXterm Pro and NehraXterm. The player loads after a click on the thumbnail.
- The same videos as small thumbnails wherever the website describes the two apps: home page, download pop-up, Downloads, `/nehraxterm/` and `/pro/`. A click plays them in a pop-up.

## Microsoft Store and Snap Store (2026-12-31)

- Links to both stores for NehraXterm and NehraXterm Pro on the home page, Downloads, Install, `/nehraxterm/` and `/pro/`, with the emoji of the system.
- Links to the PhonePe Appstore for the Android apps NehraXterm and Nehra Cyber Safety Challenge.

## Website privacy policy and footer (2027-01-02)

- New page `/privacy` in English and Hindi for the website itself. Its text is in `partials/site-privacy.html` and `.hi.html`.
- Footer: all privacy policies are under one "Privacy policies +" line. The addresses of the app policies are the same as before.
- Footer: "Designed and Developed by: Vikas Nehra" on every page.
- Git & GitHub course: 20 topics in 50+ classes (was 20 sessions).
