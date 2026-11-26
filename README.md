# Soothsayer Analytics website

The redesigned site as a Next.js 16 project (App Router, TypeScript, plain CSS).

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

## Continue in Claude Code

Open a terminal in this folder and run `claude`. It reads `CLAUDE.md`, which describes the structure, the rules to follow and what is still open.

A good first message:

> Run npm install, npm run typecheck and npm run build, fix anything that fails, then start the dev server and compare each page with the notes in CLAUDE.md.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/bespoke-ai` | Bespoke AI |
| `/augent` | AuGENT |
| `/services` | Services |
| `/industries` | Industries |
| `/case-studies` | Case studies |
| `/about` | About |
| `/careers` | Careers |
| `/contact` | Contact |

## Fonts

- **Clash Display** for headings and **Satoshi** for body text load from [Fontshare](https://www.fontshare.com) (see `app/layout.tsx`).
- **JetBrains Mono** for micro-labels is included in `app/fonts` under the SIL Open Font License.

## Deploy

Every page is prerendered, but the site runs on the Next.js server (`next start`), which also sends the security headers in `next.config.ts`.

Set one environment variable on the host **before building**:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address with no trailing slash, e.g. `https://example.com` |

It sets canonical links, social cards, `sitemap.xml` and `robots.txt`. If unset, Vercel's production domain is used, and elsewhere `https://soothsayeranalytics.com`.

- **Vercel:** import the Git repository. The Next.js defaults work. Preview deployments are blocked from search engines.
- **Other Node hosts** (Railway, Render, a VM): use Node 22, build with `npm ci && npm run build`, start with `npm start`. The server reads `PORT`.

GitHub Actions (`.github/workflows/ci.yml`) runs the type check and build on pull requests and pushes to `main`.

### Before replacing the live site

Case studies, service pages, media, blog and legal pages still link to `soothsayeranalytics.com`. If this project takes over that domain, those links will return "Page not found" until the pages are rebuilt or moved to another address (update `SITE` in `lib/data.ts`) and old URLs are redirected. See "Open items" in `CLAUDE.md`.
