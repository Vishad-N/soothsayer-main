# Soothsayer Analytics website

Next.js 16 App Router, React 19, TypeScript, plain CSS. No Tailwind or UI library. Motion (`motion`) is the one animation library, used by the learning-curve divider (`lib/learning-curve.ts`); import it dynamically so other pages do not download it. Converted from an approved static HTML design, so keep the look unless asked to change it.

## Commands

`npm run dev`, `npm run typecheck`, `npm run build`, `npm start`. There is no test or lint setup yet.

## Layout

```
app/                 one folder per route; page.tsx plus that page's CSS (home: page.tsx, home.css)
app/globals.css      tokens, fonts, shared components, section surfaces, background placement
components/          shared pieces at the top level, then ui/, layout/ and one folder per page
lib/data.ts          all repeated content: cases, industries, offices, roles, team, clients, news
lib/site.ts          public site URL for metadata, sitemap and robots (NEXT_PUBLIC_SITE_URL)
lib/routes.ts        page list, header theme per page, footer columns, mega menu, industry links
lib/industries.ts    the six industry pages: layout choices and story links; copy is in lib/industry-copy.ts
lib/vx/              the moving vector backgrounds (engine, drawings, world map)
lib/canvas/          canvas drawings: home hero, capability preview, pipeline, globe, footer wordmark
lib/art/             static SVG generators: section dividers, industry illustrations and industry hero diagrams
```

## Rules

- **Server components by default.** Add `"use client"` only for interaction or browser APIs. Canvas and SVG engines are plain TypeScript that a client component starts in `useEffect` and destroys in the cleanup.
- **Page CSS is scoped** with `:where(.p-<key>) selector`, which adds no specificity. Every page wraps its content in `<div className="p-<key>">` (`p-index` for home). Next keeps page CSS loaded after navigation, so unscoped selectors would leak.
- Some CSS depends on ids: `#wires`, `#library`, `#list`, `#count`, `#enquiry`, `#status`.
- **Type:** `--display` Clash Display for headings, `--body` Satoshi for text, `--mono` JetBrains Mono for micro-labels only (tags, counters, column headings, meta). Buttons, links and sentences stay in Satoshi.
- **Motion** must respect `prefers-reduced-motion` (`prefersReducedMotion()` in `lib/stage.ts`) and pause off screen (the shared engines already do).
- Server HTML cannot know the visitor's time. `LocalTime` and `OfficeClock` render a placeholder and fill it after mount; follow that pattern to avoid hydration errors.

## Section backgrounds and dividers

- `<Backdrop kind seed variant className pins />` draws a moving background sized to its section. Kinds are in `lib/vx/kinds.ts`.
- Seeds are `n * 37 + base`, where `n` is the order of the background on that page. They reproduce the approved arrangements, so changing one changes that drawing.
- `<Divider kind from to flip />` joins two section surfaces. `from` and `to` must match the sections above and below.

The home page is the exception. Since the visual refresh of 27 November 2026 its sections meet edge to edge, and it keeps only the animated `learning` divider, whose surfaces (`ink` to `white`) must still match its neighbours. Its card, accent and surface styles are in `app/home.css`.

"Results that matter" (`components/home/Results.tsx`, geometry in `lib/art/results.ts`) counts each figure out in units: 150 coins, 100 tiles with 70 removed, 1 and 10 blocks, 250 seats. Keep the counts and the unit keys true to the figures. The icons in `app/assets/3d` are the clay renders from 3dicons.co (CC0), with the white background removed and recoloured in teal.

On the home page, AuGENT is `AugentShowcase` with the drawing in `AugentCloud` (modules are in the order of the five features; it is an idea of the architecture, not a product screen). Digital competency is `CompetencyWheel`, with its geometry and symbols in `lib/art/competency.ts`.

DARWIN is `Darwin` (the six letters are its tabs) with the scene on each layer in `DarwinLayers`. `IsoShapes` and `components/useEased.ts` are shared by these home drawings.

The footer (every page) shows the four office clocks under a day and night map: `components/layout/OfficeDay.tsx`, drawn by `lib/canvas/daymap.ts`, with the sun's position from `lib/sun.ts`. Daylight and the sun and moon on each dial are calculated, not decoration, so keep them true.

The home page's closing section draws its own city (`CtaCity`, geometry in `lib/art/city.ts`) behind the words, which carry their own dark shading so they stay readable over it (check contrast if either moves); other pages still use the `city` backdrop where they did.

"From raw data to a system in daily use" is `Pipeline` (four stations on one track), with the scenes in `PipelineScenes`. The document processing section still uses the `.flow` list.

## Content

Facts, figures and client names come from soothsayeranalytics.com as read in late November 2026. Do not invent metrics, clients or claims. The AuGENT workflow board, the home hero animation and the industry hero diagrams are labelled as illustrative; keep those labels.

The six pages under `/industries/` take their wording from the client document "Soothsayer Website Industry Pages" (24 November 2026). `lib/industry-copy.ts` holds it word for word, including US spelling. `/industries/[slug]` renders all six. Names and menu summaries are repeated in `INDUSTRY_LINKS` (`lib/routes.ts`) so the header does not ship the full copy; change both together.

## Landing page redesign (preview)

`/preview/a` and `/preview/b` hold the three screens for client approval from the redesign plan of 27 November 2026: hero, capabilities and close, in two headline options (`lib/preview.ts`). They are `noindex` and leave `/` unchanged. Their colours and fonts (Source Serif 4, IBM Plex Mono) are scoped to `.p-preview` and do not follow the type rule above. The plan suggests Tailwind-based component libraries; those behaviours are written in plain CSS instead.

Needs client approval: all headlines (option B is our own alternative), the grouping of the eight capabilities under Explain, Predict and Optimize, and the illustrative axis and driver names in the hero. The other six sections, navigation and footer are not built. They also wait on approved logos, evidence for the four numbers, AuGENT screenshots and one measured result per featured case.

## Checked so far

- `npm run typecheck` and `npm run build` pass with Next.js 16.4.6; every route is static; `npm audit` reported 0 vulnerabilities.
- Production server: all nine routes return 200 with one `h1`, unknown URLs return 404, internal links and anchors in the server HTML resolve, security headers are sent.
- With the real fonts: no sideways scroll or header overlap on any route at 320, 375, 768, 1220, 1280, 1360 and 1440px.

## Not yet checked

- Visual comparison of each page with the approved design using the real fonts (only the top of the home page was looked at).
- Interactions in the production build.
- Safari, Firefox and real touch devices.
- The CI workflow (runs once the repository is on GitHub).

## Open items

- **Industry success stories** are marked in the document as candidates to be confirmed. Three are linked to case studies (`STORY_LINKS` in `lib/industries.ts`); confirm them and link the rest. Manufacturing has none in the document, so it lists six existing library studies. Finance has five candidates where the document says four cards.
- **Hub wording.** The `/industries` headline, introduction and list heading are not from the document.
- **Links to the old site.** Case studies, service pages, media, blog and legal pages link to `soothsayeranalytics.com` (`live()` and `caseUrl()` in `lib/data.ts`). If this project replaces that site on the same domain, those pages need to be built or kept reachable first.
- **Redirects.** Compare the old URLs with the routes here and add redirects in `next.config.ts`.
- **Contact form** opens the visitor's email app. Sending from the site needs a server action or form service, plus spam protection.
- **Office map labels** (`lib/vx/pins.ts`) show "Saudi Arabia & Bahrain" and "Bahrain" separately and omit Qatar and Kuwait, which are in the office list. Confirm with the client before changing.
- **Careers** roles were listed on 25 November 2026 and are hard-coded. Confirm they are open, or connect a source.
- **Fonts:** consider self-hosting Clash Display and Satoshi with `next/font/local` after reviewing the Fontshare licence.
