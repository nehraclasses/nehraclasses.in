# Cloudflare Workers setup

`wrangler.jsonc` holds the settings: build command, static files, database and counter start value.

## 1. Create the project

Workers & Pages > Create application > From Git repository > Connect GitHub > `nehraclasses/nehraclasses.in`

| Setting | Value |
|---|---|
| Project name | `nehraclasses` (must match `name` in `wrangler.jsonc`) |
| Production branch | `main` |
| Build command | leave empty |
| Deploy command | `npx wrangler deploy` |

The deploy builds the site and creates the D1 database `nehraclasses` if it does not exist. The tables are created on the first visit. Every push to `main` deploys again.

If the deploy cannot create the database: Storage & Databases > D1 > Create `nehraclasses`, then add its `database_id` next to `database_name` in `wrangler.jsonc`.

## 2. Secrets

Project > Settings > Variables and Secrets. Choose type **Secret** for all.

| Name | Value |
|---|---|
| `NEHRA_GEMINI_API_KEY` | Gemini API key |
| `HASH_SECRET` | Any long random text |
| `YOUTUBE_API_KEY` | Google Cloud API key, restricted to YouTube Data API v3. Optional: without it the live class timer uses the weekly timetable (Mon, Wed, Fri 9:30 PM IST) |

Change plain variables in `wrangler.jsonc`, not in the dashboard, because each deploy replaces them.

## 3. Check the `*.workers.dev` address

- Home page, `/hi/`, `/courses/`, `/nehra-xterm/`
- `/counter.php` returns `{"count": ...}`
- The AI assistant answers a question

## 4. Move the domain

1. Add `nehraclasses.in` to Cloudflare as a site on the Free plan. Check that every existing DNS record was copied, above all MX and TXT records for email.
2. At the domain registrar, replace the nameservers with the two that Cloudflare gives you.
3. Project > Settings > Domains & Routes: add `www.nehraclasses.in` and `nehraclasses.in` as custom domains.
4. Nothing to add for the redirect from `nehraclasses.in` to `https://www.nehraclasses.in`: `worker.js` does it.

Keep the InfinityFree site until the new one works on the domain.
