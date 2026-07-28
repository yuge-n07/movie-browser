# Movie Browser — Discord Activity

Search and browse movies (posters, ratings, cast, official trailers) using
TMDB's public API — rendered in our own UI, not framing their site.

## Setup

```bash
npm install
cp .env.example .env
```
Edit `.env` and paste your free key from https://www.themoviedb.org/settings/api:
```
VITE_TMDB_API_KEY=your_key_here
```

## Run locally

```bash
npm run dev
```
Opens on `http://localhost:5173`.

## Deploying (GitHub Pages)

```bash
npm run build
npm run deploy
```
Requires `gh-pages` installed as a dev dependency and a `deploy` script in
`package.json` (`gh-pages -d dist`) — see the setup steps you already have.
For a Discord Activity, host this at the **root** of a domain (e.g. a
`username.github.io` repo, not a subpath) since Discord's root URL Mapping
expects that.

## Wiring up Discord

This app talks to two external domains - TMDB's API and its image CDN -
which Discord's Activity sandbox blocks by default (any domain not
explicitly mapped gets a blocked/failed request). The fix is entirely in
the **Developer Portal**, no SDK code needed on our end:

**Activities → URL Mappings**, set all three:

| Prefix | Target |
|---|---|
| `/` | your GitHub Pages host, e.g. `yourname.github.io` |
| `/tmdb-api` | `api.themoviedb.org` |
| `/tmdb-img` | `image.tmdb.org` |

No `https://`, no trailing slashes.

`src/utils/tmdb.ts` detects when it's running inside Discord (checks if
the page's hostname ends in `.discordsays.com`) and automatically builds
requests as relative `/tmdb-api/...` and `/tmdb-img/...` paths instead of
the real TMDB domains - Discord's edge proxy then forwards those to the
real domains per the mapping table above. Outside Discord (plain browser,
testing your GitHub Pages URL directly), it just hits TMDB's real domains
as normal - same code path, no separate build needed for each environment.

We build these relative URLs directly rather than using the Discord SDK's
`patchUrlMappings` helper (which monkey-patches `fetch`/`XHR` globally) -
simpler, and avoids a few edge-case bugs that helper has with certain
URL shapes. No `@discord/embedded-app-sdk` dependency is needed at all
for this app.

## Notes

- API key is used client-side (standard for TMDB's public API — it's a
  rate-limited read key, not a secret).
- Trailers play via YouTube's official embed player — no downloading or
  redistribution of anything, fully legitimate.
- The optional "Watch" button (see `.env.example`) points at your own
  local media server if you set `VITE_WATCH_MOVIE_URL` — only works for
  whoever's device is actually running that local server.
