# Nehra Classes® — Official Website

Copyright © 2027 Nehra Classes. Official website and NehraXterm release-download metadata.

## Website

The site is a bilingual (English/Hindi) static HTML/CSS/JavaScript application with PHP endpoints for the optional AI assistant and visitor counter. The interactive practice terminal, course catalogue, roadmaps, calculators, quizzes and knowledge-base assistant are implemented in `index.html`.

## Deployment

1. Upload the repository contents to the website document root.
2. Use a PHP-enabled host with cURL and mbstring enabled for the live AI proxy.
3. Copy `config.example.php` to `config.php` on the server only. Set a valid Gemini API key and two independent long random secrets. Never commit `config.php`. Alternatively set `NEHRA_GEMINI_API_KEY` and `NEHRA_RATE_LIMIT_SECRET` in the hosting environment.
4. Ensure PHP can write `ai_ratelimit.json`, `visits_count.txt`, `visits_ips.json`, and `.counter_secret`. The `.htaccess` rules deny public reads of these files on Apache-compatible hosting. If the host does not support `.htaccess`, move runtime data outside the web root or configure equivalent access restrictions before enabling the endpoints.
5. Confirm HTTPS is enabled. The AI proxy verifies TLS certificates and does not accept browser-provided context as system instructions.

## AI assistant configuration

The AI endpoint accepts POST requests only. The server-side API key is never sent to the browser. User-supplied personal API keys are kept in page memory only and are not written to `localStorage`; they are cleared on reload. The endpoint rate-limits requests using a locked file. By default, it uses `REMOTE_ADDR`; do not enable forwarded-IP headers unless your reverse proxy is explicitly trusted and configured.

## NehraXterm downloads

`downloads.json` is the live download manifest. It is kept in sync with the embedded offline fallback in `index.html`. The repository currently contains published v0.3.0 installers; the website does not advertise v0.4.0 until matching release artifacts and verified checksums have actually been published. Download URLs point to GitHub Releases.

## Security and privacy notes

- Keep `config.php`, `.counter_secret`, `ai_ratelimit.json`, and visitor IP-hash data private.
- Runtime visitor hashes use HMAC with a private secret; raw IP addresses are not stored by this code.
- Forwarded client-IP headers are not trusted by default.
- The site still uses inline JavaScript and styles, so a strict Content-Security-Policy requires a separate nonce/hash migration and is not enabled by this patch.
- Review third-party scripts, embeds, and all dynamic HTML sinks before adding untrusted content.

## Release verification

Run `php -l ai.php` and `php -l counter.php` on a PHP host. Test the site over HTTPS, confirm the AI endpoint returns a controlled configuration error until configured, and verify that private runtime files return HTTP 403/404.
