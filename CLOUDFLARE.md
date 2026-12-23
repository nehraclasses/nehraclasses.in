# Cloudflare Pages setup

## 1. Create the project

Workers & Pages > Create > Pages > Connect to Git > `nehraclasses/nehraclasses.in`

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | None |
| Build command | `node tools/build.mjs` |
| Build output directory | `dist` |

## 2. Database for the visitor counter and AI rate limit

1. Storage & Databases > D1 > Create a database named `nehraclasses`.
2. Pages project > Settings > Bindings > Add > D1 database. Variable name: `DB`. Database: `nehraclasses`.

The tables are created on the first visit.

## 3. Variables and secrets

Pages project > Settings > Variables and Secrets

| Name | Type | Value |
|---|---|---|
| `NEHRA_GEMINI_API_KEY` | Secret | Gemini API key |
| `HASH_SECRET` | Secret | Any long random text |
| `COUNTER_START` | Text | Current visitor count, for example `370`. Read only when the tables are created. |

Then run the latest deployment again so that it picks up the settings.

## 4. Check the `*.pages.dev` address

- Home page, `/hi/`, `/courses/`, `/nehra-xterm/`
- `/counter.php` returns `{"count": ...}`
- The AI assistant answers a question

## 5. Move the domain

1. Add `nehraclasses.in` to Cloudflare as a site on the Free plan. Check that every existing DNS record was copied, above all MX and TXT records for email.
2. At the domain registrar, replace the nameservers with the two that Cloudflare gives you.
3. Pages project > Custom domains: add `www.nehraclasses.in` and `nehraclasses.in`.
4. Add a redirect rule from `nehraclasses.in` to `https://www.nehraclasses.in`.

Keep the InfinityFree site until the new one works on the domain.
