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
| `ADMIN_PASSWORD` | Password of the private pages under `/login`, 14 characters or more. Without it they stay closed. A new password logs everybody out |
| `YOUTUBE_API_KEY` | Google Cloud API key, restricted to YouTube Data API v3. Optional: without it the live class timer uses the weekly timetable (Mon, Wed, Fri 9:30 PM IST) |

Change plain variables in `wrangler.jsonc`, not in the dashboard, because each deploy replaces them.

## 3. Check the `*.workers.dev` address

- Home page, `/hi/`, `/courses/`, `/nehraxterm/`
- `/counter.php` returns `{"count": ...}`
- The AI assistant answers a question

## 4. Move the domain

1. Add `nehraclasses.in` to Cloudflare as a site on the Free plan. Check that every existing DNS record was copied, above all MX and TXT records for email.
2. At the domain registrar, replace the nameservers with the two that Cloudflare gives you.
3. Project > Settings > Domains & Routes: add `www.nehraclasses.in` and `nehraclasses.in` as custom domains.
4. Nothing to add for the redirect from `nehraclasses.in` to `https://www.nehraclasses.in`: `worker.js` does it.

Keep the InfinityFree site until the new one works on the domain.

## Meetup list

The answers of the form on `/meetup/` are in the table `meetup` of the D1 database `nehraclasses`.

Easy way: [Private pages](#private-pages).

With SQL: open Storage & Databases > D1 > `nehraclasses` > Console. The table exists after the first answer.

| To see | Command |
|---|---|
| How many people in which city | `SELECT city, COUNT(DISTINCT contact) AS people FROM meetup GROUP BY city ORDER BY people DESC` |
| Everybody, newest first | `SELECT saved, name, contact, city, role, interest, day, people, help, msg, meetup FROM meetup ORDER BY id DESC` |
| People of one city | `SELECT name, contact FROM meetup WHERE city = 'Delhi NCR'` |
| Delete a person who asks for it | `DELETE FROM meetup WHERE contact = '+919876543210'` |

Phone numbers are saved as `+91…`, emails in small letters. `meetup` is the date of the meetup, or empty when no date was fixed. These are personal details: do not put the list into this public repository.

## Private pages

`https://www.nehraclasses.in/login`, with the password from the secret `ADMIN_PASSWORD`. The menu has the meetup list: people by city, search, Excel file, delete. Do not share the password.

A new list: write a file like `functions/admin-meetup.js` and add it to `PAGES` in `functions/admin.js`.
