# Soothsayer Analytics website

The redesigned site as a Next.js 16 project (App Router, TypeScript, plain CSS).

## Run it

You need Node.js 22.12 or newer (22.22.2 or newer avoids warnings from Sanity's tools).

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

Main pages: `/`, `/bespoke-ai`, `/augent`, `/services`, `/industries` (and six industry pages), `/case-studies`, `/about`, `/careers`, `/contact`. The old site's other pages are served at their old addresses, with case studies, blog posts, media articles and jobs read from Sanity, or from `content/` while Sanity is not configured. See [docs/editing.md](docs/editing.md).

## Fonts

- **Clash Display** for headings and **Satoshi** for body text load from [Fontshare](https://www.fontshare.com) (see `app/layout.tsx`).
- **JetBrains Mono** for micro-labels is included in `app/fonts` under the SIL Open Font License.

## Deploy

Every page is prerendered, but the site runs on the Next.js server (`next start`), which also sends the security headers in `next.config.ts`.

Set the variables listed in `.env.example` on the host **before building**. `NEXT_PUBLIC_SITE_URL` sets canonical links, social cards, `sitemap.xml` and `robots.txt`, and defaults to `https://soothsayeranalytics.com`.

- **Vercel:** import the Git repository. The Next.js defaults work. Preview deployments are blocked from search engines.
- **Other Node hosts** (Railway, Render, a VM): use Node 22.22.2 or newer, build with `npm ci && npm run build`, start with `npm start`. The server reads `PORT`.

GitHub Actions (`.github/workflows/ci.yml`) runs the type check and build on pull requests and pushes to `main`.

### Before replacing the live site

Work through [migration/launch-checklist.md](migration/launch-checklist.md).
