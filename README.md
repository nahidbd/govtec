# GovTec — Governance & Technology Centre

Global intelligence on e-governance, digital public infrastructure (DPI), AI and cybersecurity.
A knowledge venture of Synapse Consulting.

Live site: https://govtec.org (GitHub repository `nahidbd/govtec`, Cloudflare Pages project `govtec`, Netlify project `govtec-org` for the forms (the name `govtec` was taken on Netlify); domain registered at Namecheap with DNS on Cloudflare). https://govtec.pages.dev and https://www.govtec.org redirect to govtec.org (functions/_middleware.js).

Earlier names: the site was Digivern, then CGTK, before GovTec (December 2026 consolidation). The old repository `nahidbd/digivern`, the Cloudflare Pages projects `digivern` and `cgtk-sc` and the Netlify project `digivern` are kept unchanged for reference; their addresses redirect to govtec.org. The site statistics database keeps its original name `digivern-stats` (Cloudflare cannot rename D1 databases).

## Files

| File | What it holds |
|---|---|
| `index.html` | Page layout and base styles |
| `theme.css` | GovTec brand theme (Nov 2026): logo lockup, navy masthead and footer, cyber-blue #00D2FF, amber #E2B83C / gold #FFD700, platinum #F8FAFC. Loaded after the base styles, so colours are changed here. Logo files: `img/emblem.webp`, `img/emblem-512.png`, `img/favicon-64.png`, `img/apple-touch-icon.png`, `img/og-cgtk.jpg` (link-preview image, from the GovTec banner). The home page opens with a banner strip (`heroStrip()` in `app.js`, artwork `img/hero-globe.webp`): the tagline and the five core themes, each linking to the News Desk filtered to that theme. |
| `app.js` | How pages are drawn (routing, filters, forms) |
| `data.js` | All content: news, reports, country profiles, tracker, glossary, sources |
| `focus.js` | Monthly Focus: the Country of the Month and Sector of the Month pages (`#focus`, `#focus-country`, `#focus-sector`), with key numbers, map, facts, analysis, people's views and numbered sources. Older months stay in the archive. |
| `events.js` | Events calendar (EVENTS) and open grants and funding calls (FUNDING) |
| `tools/collect-leads.mjs` and `.github/workflows/collect-leads.yml` | Daily lead collection from Gemini and ChatGPT (see below) |
| `images.js`, `img/`, `tools/process-images.mjs`, `.github/workflows/process-images.yml` | Images for news items (see below) |
| `tools/check-sources.mjs` and `.github/workflows/check-sources.yml` | Monthly link check of the "Our sources" list (`SOURCES` in `data.js`: name, url, group, region, country, sectors). Writes `tools/sources-report.json` and sets `SOURCES_CHECKED`. The page shows how many news items cite each source; "Propose a source" posts to the Netlify contact form with the subject "GovTec source proposal". |
| `analysis.js` | In-depth analysis: key numbers, charts, timeline, impact assessment, global and in-country comparison, numbered sources |
| `_headers` | Security headers, including a report-only Content-Security-Policy (logs problems, blocks nothing) |
| `functions/_middleware.js` | Redirects old addresses; hides repository files (`.github/`, `tools/`, `README.md`, `*.toml`) from the live site |
| `wrangler.toml` | Cloudflare Pages settings and the statistics database binding |
| `functions/api/hit.js` | Records a page view (no cookies, no IP addresses) |
| `functions/api/stats.js` | Returns totals for the Site statistics page (`#stats`) |
| `netlify.toml` | Legacy Netlify settings (not used by Cloudflare) |

## Publishing

The repository is linked to Cloudflare Pages (project `govtec`, no build step). Every push to `main` publishes the site automatically within about a minute.

The Write for GovTec, Consulting Desk and Contact forms are sent to Netlify Forms on govtec-org.netlify.app (Netlify project `govtec-org`, built from the `netlify-forms` branch, which holds only the form definitions). Every submission is emailed to hello@synapseconsulting.services and kept in Netlify.

## Country profiles

`COUNTRIES` in `data.js` lists all 193 UN member states with region, flag code and UN E-Government Development Index 2024 rank and score (UN DESA). Every country has a page; countries with an entry in `PROFILES` get the full profile. Each profile has a `reviewed` date: the day every row was last checked against its sources. The daily update re-checks the profiles with the oldest `reviewed` dates and writes one new full profile each day until all 193 are done.

## Monthly Focus

Each month GovTec covers one country and one sector in more depth. November 2026: **Uganda** and **Agritech**.

- The editor chooses the next country and sector and records them in `NEXT` in `focus.js` (or tells Claude in chat).
- On the first day of the month the daily update adds the new month at the top of `MONTHS`, builds the country profile in `data.js` if it does not exist yet, and sets `NEXT` back to `null`. Past months stay online at `#focus-country-YYYY-MM` and `#focus-sector-YYYY-MM`.
- During the month the daily update adds extra news on the focus country (including its own national media and official sites) and on the focus sector worldwide, and refreshes the focus pages when sources show a change.

## Leads from Gemini and ChatGPT

Every morning at 05:05 Dhaka time a GitHub Actions job asks Gemini (with Google Search) and ChatGPT (with web search) for developments from the last 48 hours in GovTec's themes, the Country of the Month and the Sector of the Month. It saves the answers as **unverified leads** in `leads/latest.json` on the separate `leads` branch (last 30 days kept). Nothing on that branch is published on the site.

The daily update reads the leads, opens every source link itself, and publishes only what the original source confirms. Gemini and ChatGPT are never cited as sources.

Setup (GitHub → Settings → Secrets and variables → Actions):

- Secrets: `GEMINI_API_KEY` (from Google AI Studio) and `OPENAI_API_KEY` (from the OpenAI API platform). Either one alone also works.
- Optional variables: `GEMINI_MODEL` (default `gemini-2.5-pro`) and `OPENAI_MODEL` (default `gpt-5`) to switch models without changing code.
- Test: Actions → "Collect leads (Gemini and ChatGPT)" → Run workflow.

## Infographics

Every in-depth analysis and Monthly Focus page has an "At a glance" infographic (`infographic` field; block types are documented at the top of `analysis.js`): icons with key figures, step-by-step flows, icon grids for shares, comparison bars and progress meters. They are drawn by the site's code from the page's own verified figures, each with its numbered source, so the numbers are always exact. Image generators are not used for infographics because they can garble text and numbers.

## Images for news items

Each news item can have one image, shown on the story page, the front page and the News Desk.

1. The daily update adds a request to `images.js` for each new item: a Wikimedia Commons file showing a place, infrastructure, technology or sector scene (never a public figure or an identifiable person as the subject), plus a description for an illustration as a fallback.
2. Pushing `images.js` starts the "Process images" GitHub Actions job. It reads the file's licence from Wikimedia Commons and accepts only public domain, CC0, CC BY or CC BY-SA files without extra restrictions, then saves a 1200×675 WebP in `img/` with the author credit and licence.
3. If no usable photo exists, the job asks Gemini (secret `GEMINI_API_KEY`, optional variable `GEMINI_IMAGE_MODEL`, default `gemini-2.5-flash-image`) for an editorial illustration with no real people, text, logos or flags. Illustrations are labelled on the site as "AI-generated illustration, not a photograph of the events described".
4. Items about elections, conflict, disasters, crime or health emergencies are marked `noAi`: they get a licensed photo or no image at all.

News outlets' photos are never used: they are copyrighted.

## Daily update

A scheduled task updates `data.js` every morning:

1. Search approved sources for new developments in the eight themes.
2. Add new items to `NEWS`, each with a summary in GovTec's own words, a "why it matters" note, a date and source links.
3. Check every name, number and date against the source before adding it.
4. Update the Policy Tracker and country profiles when a source shows a change.
5. Refresh the Weekly Global Brief on Mondays.
6. Set `UPDATED` to the day's date, check the site still loads, and push to `main`.

Items go live automatically. The Editor-in-Chief reviews them after publication; corrections are logged within 24 hours.

## Caching and fresh content

- `_headers` makes browsers check every file with the server on each visit (`Cache-Control: no-cache`). Unchanged files return a small "304 Not Modified", so pages stay fast, and anything newly published appears on the next load.
- `tools/build-seo.mjs` (run by the "Build static pages" workflow after every content or code change) stamps each script and stylesheet link with a fingerprint of the file (`app.js?v=<hash>`), so a changed file is always fetched fresh. Never edit the `?v=` values by hand.
- The same build writes `version.json` and `<meta name="site-version">` in `index.html`. `update-check.js` compares them in open tabs: when a reader returns to the tab, restores it with the back button, or keeps it open (checked every 15 minutes), it shows a "New updates have been published · Refresh" bar, and reloads by itself if the reader was away for 30 minutes or more.
