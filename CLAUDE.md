# Soothsayer Analytics website

Next.js 16 App Router, React 19, TypeScript, plain CSS. No Tailwind or UI library. Motion (`motion`) is the one animation library, used by the learning-curve divider (`lib/learning-curve.ts`); import it dynamically so other pages do not download it. Converted from an approved static HTML design, so keep the look unless asked to change it.

## Commands

`npm run dev`, `npm run typecheck`, `npm run build`, `npm start`. There is no test or lint setup yet.

`npm run verify` checks a production build (run `npm run build` first) and writes `migration/verify.md`. `npm run snapshot`, `npm run migrate` (`-- --dry-run` sends nothing to Sanity) and `npm run extract:pages` carry content over from the old site.

## Layout

```
app/(site)/          one folder per route; page.tsx plus that page's CSS (home: page.tsx, home.css)
app/(site)/[page]/   the 24 pages carried over from the old site, from content/pages.json
app/studio/          Sanity Studio; app/api/revalidate/ is its publishing webhook
app/content.css      pages carried over and published; app/forms.css the forms
app/globals.css      tokens, fonts, shared components, section surfaces, background placement
components/          shared pieces at the top level, then ui/, layout/ and one folder per page
lib/data.ts          repeated content editors do not change: capabilities, industries, offices, team, clients, news picks
lib/content/         case studies, articles and jobs: Sanity when configured, otherwise content/*.json
sanity/, sanity.config.ts  schemas and Studio setup; editor guide in docs/editing.md
content/             the local copy written by the migration (do not edit pages.json by hand)
public/public/       files kept at their old /public/... addresses
scripts/, migration/  migration, verification and their reports
lib/site.ts          public site URL for metadata, sitemap and robots (NEXT_PUBLIC_SITE_URL)
lib/routes.ts        page list, header theme per page, footer columns, mega menu, industry links
lib/industries.ts    the six industry pages: layout choices and story links; copy is in lib/industry-copy.ts
lib/vx/              the moving vector backgrounds (engine, drawings, world map)
lib/canvas/          canvas drawings: home hero, capability preview, pipeline, globe, footer wordmark
lib/art/             static SVG generators: section dividers, industry illustrations and industry hero diagrams
```

## Content and links

- Read case studies, articles and jobs through `lib/content`, on the server. Pass what a client component needs as props. A study can be unpublished at any time, so never assume a slug exists.
- A case study page shows about one page of its PDF after the Background, then leads to the download form (`lib/content/previews.ts`, `components/case-studies/CasePreview.tsx`). The text comes from `content/case-study-previews.json` (`node scripts/extract-case-pdfs.mjs`) and `content/case-study-previews-scanned.json` (`node scripts/ocr-case-pdfs.mjs`, Windows OCR, a few minutes); review it in `migration/case-study-extract*.md`. OCR can misread, so check it against the PDF. Do not edit those JSON files by hand; the whole study stays behind the form.
- Never link to `https://soothsayeranalytics.com/...`; use paths. `cleanHref` in `lib/content/links.ts` rewrites links in content, and holds the table of moved pages that `next.config.ts` redirects. All permanent redirects are set up in `next.config.ts`.
- Content from the old site is untrusted: the old server is likely compromised. `/philanthropy` was hijacked once (a gambling page); it was fixed in December 2026 and is read like any other page, but check its text for spam before using it.
- Keep odd slugs as they are (`sales-representative-AI-solutions`, `-al-driven-`, `-al-initiative`).
- Video files are never committed. They come from Cloudflare R2 or Cloudinary: `content/video-urls.json`, then `NEXT_PUBLIC_VIDEO_BASE_URL` (see `docs/videos.md`).
- Case study titles, industries and list order, and blog titles and summaries, follow the live site exactly. Do not shorten or rewrite them. A case study's industry is its tab on the old list page; one under no tab is `cross`.
- Forms use `components/forms/useFormspree.ts`. New-tab links need `rel="noopener noreferrer"` (`SmartLink` adds it).

## Rules

- **Server components by default.** Add `"use client"` only for interaction or browser APIs. Canvas and SVG engines are plain TypeScript that a client component starts in `useEffect` and destroys in the cleanup.
- **Browser components** that read content get it from a provider or props, not from `lib/content`.
- **Page CSS is scoped** with `:where(.p-<key>) selector`, which adds no specificity. Every page wraps its content in `<div className="p-<key>">` (`p-index` for home). Next keeps page CSS loaded after navigation, so unscoped selectors would leak.
- Some CSS depends on ids: `#wires`, `#library`, `#list`, `#count`, `#enquiry`, `#status`.
- **Type:** `--display` Montserrat for headings (loaded with `next/font` in `app/layout.tsx`; the footer wordmark alone stays in Clash Display), `--body` Satoshi for text, `--mono` JetBrains Mono for micro-labels only (tags, counters, column headings, meta). Buttons, links and sentences stay in Satoshi.
- **Motion** must respect `prefers-reduced-motion` (`prefersReducedMotion()` in `lib/stage.ts`) and pause off screen (the shared engines already do).
- Server HTML cannot know the visitor's time. `LocalTime` and `OfficeClock` render a placeholder and fill it after mount; follow that pattern to avoid hydration errors.

## Dark surfaces have depth (theme rule)

The lit, near-black navy of the home hero is part of the theme in `app/globals.css` (tokens `--night`, `--depth-glows`, `--depth-night`, `--depth-soft`; rules under "depth"). **Every dark surface must have it. Never ship a flat dark section.**

- It is automatic: give a section `s s-ink`, `s s-deep` or `s s-steel` (add `hero` for the top of a page, which gets the stronger light). The footer has it too. Do not write a page-level `background` for a dark section.
- A new kind of dark surface uses these classes or tokens; do not copy gradient values into page CSS.
- Set only `background-color` on the surface classes. A `background` shorthand would wipe out the depth.
- Each surface returns to `--surf` at its shared edges so dividers meet it without a seam. A new surface colour needs `--surf` and `--depth-core`.
- Light sections and the light heroes (services, case studies, careers) stay light. The home page keeps its own section backgrounds.

## Heroes (theme rule)

The headline, its introduction and the main button must be on the first screen of a 1366 x 650 window and a 375 x 740 phone. Size the headline by width and height (`clamp(..., min(vw, svh), ...)`), keep long context below the actions, and nothing in a background may pass behind the header controls. Live backgrounds draw what the words beside them say, show no figures, use `createStage` (pauses off screen) and leave a complete still picture with reduced motion.

- `/bespoke-ai`: `components/bespoke/SystemScene.tsx`, drawn by `lib/canvas/system.ts`: the model, then the pipeline, application and operations of the introduction, in that order. It replaced the sphere backdrop.
- Industry pages: words beside a framed diagram; the body paragraph runs below them.

## Industry page visuals

The sections draw the copy in `lib/industry-copy.ts`. When a sector, work area or story is added or renamed, give it a drawing too.

- Sectors: one drawing per sector name, `lib/art/industry-sectors.ts`.
- Work areas: a different diagram for each of the 30 areas, keyed `slug/theme`, `lib/art/industry-work.ts`.
- Stories: `lib/art/industry-story.ts`. **A figure there must be one the story itself states, drawn to scale** (ring filled to it, that many units, bars in proportion). Change copy and picture together. A story with only a case study link shows that study's cover.
- `components/industry/Figures.tsx` highlights figures inside result sentences without changing a word.
- Drawings carry no words or numbers inside the SVG (the hero diagrams excepted). Entrances wait until first seen (`.iv[data-watched]`), loops pause off screen, and each drawing is complete without motion or scripts.

## Predictive analytics page

`/predictive-analytics` shares the `[page]` template but has its own pieces, scoped to `.p-predictive` (`components/predictive/`): `OutcomeBoard` (a Galton board, geometry in `lib/art/outcome-board.ts`: beads form a predictable pile, and a switch tips the gate that stands for the recommended action; deliberately not a chart, so it does not repeat the home hero), `Examples` (the second paragraph word for word, with the drawings in `lib/art/predictive.ts`; the old stock picture is not shown) and `EnquiryAside` beside the form. The drawings are illustrative, show no figures and keep their labels. Needs client approval: the three example headings, the drawing keys, the board's switch and outcome labels, the illustrative note, and the Predict, Explain and Improve prompts.

## Multilingual virtual assistant page

`/multilingual-virtual-assistant` shares the `[page]` template but has its own arrangement (`components/assistant/`, scoped to `.p-assistant`; `readAssistant` returns null and the shared template takes over if the content changes shape). Every word is from `content/pages.json`: the first sentence is the hero introduction and the rest sits beside the video; a stray leading ":" on one capability and a trailing ":" on one application heading are dropped. Drawings are in `lib/art/assistant.ts`, with no words or figures: the hero (people speaking in text, voice and typing, one assistant, three answers; an idea of the demo), a globe-with-voices header for Capabilities, a hub-and-seven-places header for Applications (the seven applications), and one icon per capability and application keyed by its title (`capIcon`, `appIcon`). Card entrances wait until seen (`components/assistant/Watch.tsx`); loops run only on screen. Needs client approval: the drawings, and the card order and widths (first and last capability are wide).

## Capability drawings

The eight drawings on `/bespoke-ai`, also atop the capability pages (Predictive analytics has its own hero), are in `lib/art/capabilities.ts`, styled and animated by `components/bespoke/capability-art.css`. Each has its own composition drawn from that capability's description and uses, on a shared dark stage with depth. No words or figures inside the SVG; entrances wait until seen, loops pause off screen, and each is complete without motion or scripts.

The six industry heroes have the `nexus` background (`lib/vx/nexus.ts`, variant is the industry key): neural networks and data-science motifs wired to five icons of that industry, placed clear of the words with `lib/vx/room.ts`. No words or figures. A new industry needs its own five icons.

On desktop (1101px and wider) the industry hero is ordered headline, diagram, actions: one accent phrase in the headline (the second sentence, or `mark` in `lib/industries.ts`), a solid diagram panel that nothing shows through, and the `nexus` background dimmed behind the content. Keep the background quieter than both.

Manufacturing follows its 8 December document: the longer layout, with the sections in the document order (Production after the systems diagram) and no directory of product names. A page whose `extended` copy has no `directory` gets that order (`late` in `app/(site)/industries/[slug]/page.tsx`); Retail follows its 8 December document the same way (no directory, so `late` order; its drawings are unchanged, `lib/art/industry-retail.ts`; the CTA is "Tell us which decision you want to improve."). The other three pages keep the 3 and 4 December order until their 8 December documents are applied. Its drawings are `lib/art/industry-mfg.ts` (`MFG_ART`): the results band draws the stated figures to scale (a warning from four hours to one hour ahead, 13 units for ~$13M, 9 of 10 dots). The document gives no success stories, so the page still lists six library studies (`MANUFACTURING_STUDIES`).

Industry success stories are white cards on the dark section, each drawing on its own dark ground. Their background (`lib/vx/outcomes.ts`) only frames them: the industry's emblem beside the heading, climbing courses and a landscape of data along the foot. Keep it quieter than the cards.

## Images (theme rule)

Every picture on the site is WebP. Convert new ones before committing; the migration converts what it downloads (`scripts/lib/webp.ts`). Two files stay in their old format on purpose: `app/icon.png` (Next.js does not accept a WebP icon) and `public/public/home/assets/img/Soothsayer-Analytics.jpg` (kept so an old link works; no page shows it). `npm run verify` checks this.

## Section backgrounds and dividers

- `foresight` is the brand's sky, drawn in `lib/vx/kinds.ts`: faint signs, constellations that are traced and let go, and orbits (echoing the logo sphere) where a traveller has a solid trail behind and a dotted forecast ahead. Long courses, armillary spheres, readings, dials and a faint chart fill it. Spheres, readings, dials and constellations are placed in the largest areas clear of the words (`wordsOver` in `lib/vx/engine.ts`). It replaced the circuit-board drawing at the client's request; do not bring chip or circuit motifs back. It adds line art only and does not change surface gradients.
- `<Backdrop kind seed variant className pins />` draws a moving background sized to its section. Kinds are in `lib/vx/kinds.ts`.
- Seeds are `n * 37 + base`, where `n` is the order of the background on that page. They reproduce the approved arrangements, so changing one changes that drawing.
- `<Divider kind from to flip />` joins two section surfaces. `from` and `to` must match the sections above and below.

The home page is the exception. Since the visual refresh of 27 November 2026 its sections meet edge to edge, and it keeps only the animated `learning` divider, whose surfaces (`ink` to `white`) must still match its neighbours. Its card, accent and surface styles are in `app/home.css`.

"Results that matter" (`components/home/Results.tsx`, geometry in `lib/art/results.ts`) counts each figure out in units: 150 coins, 100 tiles with 70 removed, 1 and 10 blocks, 250 seats. Keep the counts and the unit keys true to the figures. The icons in `app/assets/3d` are the clay renders from 3dicons.co (CC0), with the white background removed and recoloured in teal.

On the home page, AuGENT is `AugentShowcase` with the drawing in `AugentCloud` (modules are in the order of the five features; it is an idea of the architecture, not a product screen). Digital competency is `CompetencyWheel`, with its geometry and symbols in `lib/art/competency.ts`.

DARWIN is `Darwin` (the six letters are its tabs) with the scene on each layer in `DarwinLayers`. `IsoShapes` and `components/useEased.ts` are shared by these home drawings.

The footer (every page) shows the four office clocks under a day and night map: `components/layout/OfficeDay.tsx`, drawn by `lib/canvas/daymap.ts`, with the sun's position from `lib/sun.ts`. Daylight and the sun and moon on each dial are calculated, not decoration, so keep them true.

**One city (theme rule).** Wherever a section stands on a city, use the home page's: `components/CtaCity.tsx` (geometry in `lib/art/city.ts`, styles in `components/city.css`). For a closing section pass `city` to `<Cta>`, as the home, industry and Services pages do; the About hero draws it along its foot. Do not use the old `city` backdrop kind. The words carry their own dark shading (check contrast if either moves).

"From raw data to a system in daily use" is `Pipeline` (four stations on one track), with the scenes in `PipelineScenes`. The document processing section still uses the `.flow` list.

## Content

Facts, figures and client names come from soothsayeranalytics.com as read in late November 2026. Do not invent metrics, clients or claims. The AuGENT workflow board, the home hero animation and the industry hero diagrams are labelled as illustrative; keep those labels.

The six pages under `/industries/` take their wording from the client document "Soothsayer Website Industry Pages" (24 November 2026). `lib/industry-copy.ts` holds it word for word, including US spelling. `/industries/[slug]` renders all six. Names and menu summaries are repeated in `INDUSTRY_LINKS` (`lib/routes.ts`) so the header does not ship the full copy; change both together.

## Landing page redesign (preview)

`/preview/a` and `/preview/b` hold the three screens for client approval from the redesign plan of 27 November 2026: hero, capabilities and close, in two headline options (`lib/preview.ts`). They are `noindex` and leave `/` unchanged. Their colours and mono font (IBM Plex Mono) are scoped to `.p-preview` and do not follow the type rule above; their headings use `--display`. The plan suggests Tailwind-based component libraries; those behaviours are written in plain CSS instead.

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

- **Launch:** work through `migration/launch-checklist.md`. It waits on a Sanity project, three Formspree form IDs, the 55 videos on Cloudflare R2 or Cloudinary and, if wanted, a GTM ID.
- **Sanity has not been connected.** The import, the Studio and publishing have not run against a real project.
- **Reports to review:** `migration/report.md` and `migration/pages-report.md` (missing PDF, empty bodies, mismatched titles, broken old pictures, an unfamiliar audio player).
- **Industry success stories** are marked in the document as candidates to be confirmed. Three are linked to case studies (`STORY_LINKS` in `lib/industries.ts`); confirm them and link the rest. Manufacturing has none in the document, so it lists six existing library studies. Finance has five candidates where the document says four cards.
- **Hub wording.** The `/industries` headline, introduction and list heading are not from the document.
- **Wording written during the build** needs client approval: the blog and media introductions and calls to action, the headings around the download, application and enquiry forms, form error messages, the video "being moved" note.
- **Office map labels** (`lib/vx/pins.ts`) show "Saudi Arabia & Bahrain" and "Bahrain" separately and omit Qatar and Kuwait, which are in the office list. Confirm with the client before changing.
- **Dividers:** keep them smooth. The jagged `signal`, comb `ruler` and bar `histogram` drawings were replaced at the client's request.
- **Fonts:** consider self-hosting Clash Display and Satoshi with `next/font/local` after reviewing the Fontshare licence.
