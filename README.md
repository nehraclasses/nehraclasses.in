# Nehra Classes® website

Source of https://www.nehraclasses.in. Copyright © 2027 Nehra Classes.

The site is static HTML, CSS and JavaScript in English and Hindi, plus small server functions: the AI assistant, the visitor counter, the next live class and the meetup form.

## Build

```
node tools/build.mjs
```

Needs Node 18 or newer and no packages. The result goes into `dist/`. Only `dist/` is published. Do not upload the root `index.html` by itself, because its links point to pages that the build creates.

## Where to change things

| To change | Edit |
|---|---|
| Home page, course list, prices, syllabus, reviews | `index.html` (`var C=[`, `var REVIEWS=[`) |
| YouTube membership price | `index.html`: `var MEM={price:...}` |
| What a paid course includes (videos, files) | `index.html`: `videos` and `files` in the course list `var C`, sentence in `perks` |
| Student reviews and photos | `index.html`: `var REVIEWS`, photos in `reviews/` |
| "Free video classes" section | `index.html`: `var FREE=[...]`, and the same playlist ids in `functions/live.js`: `FREE_LISTS` |
| Texts in English and Hindi | `index.html` (`var I18N=`) |
| Price date shown under the courses | `price_note` in `index.html`, in both languages |
| FAQ | `faq-data.js`. `top: true`: the questions that show before "See all questions" is pressed |
| Next meetup (date, city, place, topic) and the list of cities | `meetup.json`. Date as `2027-02-14`; empty: the page says that the next meetup is being planned. After the day the page does that by itself. Cities by state: `["English", "हिन्दी"]`, a third text is a longer English label |
| Career roadmap page `/roadmap/` (order, weeks, projects) | `tools/roadmap.mjs`. The short roadmap on the home page is `var ROADS` in `index.html`: keep the same order |
| Meetup page and its texts | `tools/meetup.mjs`; the form is saved by `functions/meetup.js`; the list: see "Private pages" in [CLOUDFLARE.md](CLOUDFLARE.md) |
| NehraXterm privacy policy (all platforms) | `partials/xterm-privacy.html` and `partials/xterm-privacy.hi.html`; change both (date and first lines: `PRIV` in `tools/build.mjs`). Keep the address `/nehraxterm-privacy.html`: the app opens it |
| NehraXterm downloads | `downloads.json`, `downloads-android.json`, and `downloads-ios.json` when the iOS app is out |
| NehraXterm Pro: version, files, SHA-256 | `downloads-pro.json` (`released`, `size` and `sha256` may stay empty) |
| NehraXterm Pro: DNF repository and snap | `rpm/pro/` is written by the release workflow of `NehraXterm-Pro`, like `downloads-pro.json`. The Install page shows it by itself. When the snap is in `stable`, set `PRO_SNAP` to `true` in `tools/install.mjs` |
| NehraXterm Pro: buying | `buyForm` and `buyScript` in `tools/build.mjs`. The payment is started by the licence server (repository `NehraXterm-Pro`, folder `licence-server`), where the price is set too |
| NehraXterm Pro: features, price, texts of `/pro/` | `pro` in `APPS` in `tools/pages.mjs` (price also in `faq-data.js`, `index.html` and `tools/build.mjs`) |
| Cards on the home page | `appCards` in `tools/build.mjs`, texts in `tools/pages.mjs` |
| Text of the page `/nehraxterm/` | `partials/xterm-page.html` |
| Refund policy | `pol…` in `index.html`, in both languages |
| Cyber Safety Challenge download | `downloads-cyber.json`. The workflow "Publish to website" in `NehraCyberSafetyChallenge` replaces it with every version tag |
| Downloads page and pop-up (More > Downloads) | Texts: `APPS` in `tools/pages.mjs`; styles: `partials/downloads.css`; pictures: `apps/`. Versions and links come from `downloads*.json` |
| Demo videos of NehraXterm and NehraXterm Pro | YouTube ids in `tools/video.mjs`. They show on the home page, Downloads, Install, `/nehraxterm/` and `/pro/`; `demo-video.js` plays them |
| Install page `/install/` (More > Install) | `tools/install.mjs` (English and Hindi). Links to the Microsoft Store, the Snap Store and the PhonePe Appstore for all pages: `STORES` in the same file |
| Install guides | `partials/xterm-guides.html` |
| Lab tools (pop-up on the home page and page `/tools/`) | `index.html`: between `tools-start` and `tools-end`. The build makes `/tools/` from the same part |
| Tool pages and page titles | `tools/pages.mjs` |
| Menu and footer | `index.html` for the home page and `layout` in `tools/build.mjs` for all other pages. Change both |
| Styles of the inner pages | `partials/inner.css` |

Course pages, the Hindi site, the sitemap and structured data are created from these files.

## Hosting

Cloudflare Workers: see [CLOUDFLARE.md](CLOUDFLARE.md). `worker.js` sends `/ai.php`, `/counter.php`, `/live.json` (next YouTube live stream), `/meetup/join` (meetup form) and `/login` (private pages of the owner) to the code in `functions/`; everything else is a static file from `dist/`.

`ai.php`, `counter.php`, `.htaccess` and `private/` are the versions for a PHP host. The build never copies them to `dist/`.

## Secrets

Never commit API keys. On Cloudflare the Gemini key is the secret `NEHRA_GEMINI_API_KEY`. On a PHP host it is in `private/ai-config.php`, which Git ignores.
