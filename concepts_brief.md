# Concept brief: new home page hero

- **Author:** not set
- **Date:** 2026-12-01
- **Mode:** Brainstorm. No project code was changed. Nothing was built, run or rendered.
- **Concept:** Replace the home hero with a creative, probably light design that shows Soothsayer Analytics as a data analytics company solving many different business problems, using its real published work instead of a generic chart. The hero's current wording and two buttons stay, the three headline lines read clearly together, and the main content and a meaningful part of the visual fit on desktop and phone screens. It uses nothing from `/preview` and reuses only wording already published on the site.

## Reviewer status

| Reviewer | Status |
| --- | --- |
| `egm-design` | completed |
| `egm-codebase-details` | completed |
| `egm-zoom-out` | completed |
| `egm-comprehension` | completed |
| `egm-implementation-readiness` | completed |
| `egm-structural` | completed |
| `egm-inventive-catalyst` | completed |

## 1. The need

The owner says the current hero "looks AI slop". Visitors should see "that this is a data analysis company that have many solutions to the problems". The owner asks for the same content in a new visual form, allows a light theme, wants "something creative", and wants nothing related to `/preview`.

What the current hero does wrong (from the two screenshots and the code):

- One abstract chart with "Value" and "Time" axes suggests a forecasting tool. It shows no range of problems or industries.
- Two of the three headline lines are grey and look disabled. The real `h1` is hidden, and the visible lines are tabs that change every 7 seconds.
- On a 375 x 740 phone the third line wraps, the buttons end near y=580, and only the top of the chart shows.

In five seconds a new visitor should understand four things: the company works with business data; it has worked on clearly different real problems; what is shown is its work, not a live dashboard; and they can book a consultation or browse the studies.

The fixed wording says "machine learning and AI", not "data analytics". The search of the TypeScript files and `pages.json` found no "data analytics company" phrase. The published forms are "data science consulting firm" (home questions) and "AI and data science company" (About). The visual must carry this idea without a new label.

## 2. Fixed rules

- Headline, introduction and main button on the first screen at 1366 x 650 and 375 x 740. Size the headline by width and height.
- Respect reduced motion, pause moving things off screen, and show a complete still picture.
- No invented metrics, clients or claims. Case study titles follow the live site exactly: no shortening, rewriting, ellipsis, line clamp or forced uppercase.
- Never assume a study exists. Any study can be unpublished.
- Montserrat headings, Satoshi text, JetBrains Mono for micro-labels only, navy and cyan. Plain CSS. Motion, if used, is imported dynamically.
- A dark surface must use the depth classes or tokens. Nothing in a background passes behind the header controls.
- Nothing imported or copied from `/preview`, `components/preview`, `lib/preview.ts` or `.p-preview`. This includes grouping the capabilities under Explain, Predict and Optimize, which `CLAUDE.md` lists as awaiting client approval.

## 3. Wording

| Current string | Proposal |
| --- | --- |
| The three headline lines | Keep exactly, as one visible `h1`, all at the same strength |
| Introduction sentence | Keep exactly |
| "Schedule a consultation" and its link | Keep exactly |
| "See 57 case studies" and its link | Keep the words. Take the number from the published list (it is hard-coded today). Reviewers suggest "Case studies" if the list is empty; handle the singular too |
| Three chart caption headings and texts | **Owner decides.** Suggested: remove with the chart |
| Chart labels, drag hint, tab list label | Remove with the chart |
| "Illustrative animation, not client data" | Remove with the chart. If drawings replace it, keep an illustrative label using published wording. `CLAUDE.md` requires the current label while the animation exists. Never place it so that it calls real study titles illustrative |

Possible sources of new text:

| Source | Use and caution |
| --- | --- |
| Case study `listTitle` | The main proof. Local samples match `title`; not all 57 were compared. Sanity calls this field "Short title", so an editor could break the exact-title rule |
| Capability names and summaries (`lib/data.ts`) | Short and published. Some, such as "Pattern recognition", name a method, not a problem |
| Industry names (`lib/data.ts`) | Secondary labels. `lib/routes.ts` and the case study filter use different names |
| "Uses" phrases in `DETAIL` (`app/(site)/bespoke-ai/page.tsx`) | Concise problem names, such as "Duplicate and fraudulent claim detection". They describe a capability, not one study. Their order does **not** reliably match the study list beside them, so never pair by position |
| Study summaries and bodies | Do not use. Many summaries are cut-off body text or repeated company text, and there is no "problem" field |

New visible headings, outcome lines, problem questions or control labels break the wording rule. Screen-reader names for new controls need the same check.

**Open point:** "published on the site" could mean the old live site or this rebuild. Some rebuild wording, including the "uses" phrases, may have been written during the build and should not be assumed approved.

## 4. What the data supports

Counts are from the local `content/caseStudies.json`. Connected Sanity data may differ, and Sanity has never been connected.

- **57 studies, very uneven by industry:** manufacturing 26, supply chain and retail 12, insurance 8, cross-industry 7, energy 3, healthcare 1. There is no finance key. Do not organise the hero by industry.
- **24 studies have a capability tag: exactly 3 for each of the 8 capabilities** (checked during synthesis).
  - The tags were chosen for this design (`scripts/seed.ts`) and did not come from the old site. The same groups appear on `/bespoke-ai`.
  - They are a sample, not a map of all 57. Healthcare has one tagged study, and all three optimization studies are retail.
  - The field is optional, so editors can change the balance.
- **Fields:** `getCases()` drops `capability` and `cover`. Call `getCaseStudyList()` on the server and pass only the fields needed.
- **Titles:** several exceed 100 characters. Two contain "Al" with a letter l instead of "AI", and one contains "Yieldcase". Prefer other studies for the hero and report these to the owner. Never correct them silently.
- **Repetition:** the six olefin plant titles are nearly identical. The document processing section lower on the home page already shows `cases.slice(1,4)`.
- **Covers:** records list 266 x 384 WebP portraits, sharp at 2x only up to about 133 x 192 CSS px. Reviewers viewed only some. Those looked like stock or generated art, and some contain words or figures ("INVOICE", "Chat Bot", finance-screen numbers). **Do not make covers the main visual.** A wall of them risks the same "AI slop" complaint. File presence and weight were not fully checked.

A possible first set, one per capability, chosen from tagged studies. Test fit before accepting it; some are still long.

| Capability | Exact title |
| --- | --- |
| Pattern recognition | Detecting Duplicate Claims via Machine Learning |
| Optimization | Ship from Store Optimization for a Leading Retailer |
| Computer vision | Deep Learning Vision Based Quality Inspection for a Leading Appliance Manufacturer |
| Predictive analytics | AI-Driven Electricity and Gas Price Forecasting for Predictive Procurement |
| Unstructured data | Unstructured Report Analysis for a Leading Chemical Manufacturer |
| IoT and big data | AI-Driven Dynamic Grid Stability Check for a Large Power Utility |
| Generative AI | Fine Tuned LLM based Information Extractor for FinTech Company |
| Text analytics and NLP | Understanding Emergency Call Specifics Using Technician Notes for a Leading Utility Company |

## 5. Hierarchy and page join

**Order:** headline, introduction, main button, second button, then the work. On desktop the work can sit beside the words. On a phone it follows them. The work must not compete with the `h1`, and nothing in it may dim or switch the headline lines.

**Page join:** the white client strip, then light sections, follow the hero. Use a soft tinted ground or a clear rule so the hero does not run into the strip. No new divider is needed, and the client strip need not be on the first screen. Never pair a client name from that strip with an unnamed study.

**Do not repeat the page below.** It already has "Eight ways we apply AI", industry tabs with counts and study rows, document processing rows, and a client marquee. The hero should show **work side by side**, not be another capability explorer, sector selector, row list or marquee. AuGENT and services already have header links, and AuGENT has its own section. Capability grouping shows the range of solutions, but not products and services. Tell the owner this plainly.

## 6. Tensions and how to resolve them

| Tension | Resolution |
| --- | --- |
| Many problems versus a calm phone screen | Show a few whole examples. Let the rest follow below, or show short names for breadth and one title for depth |
| Exact long titles versus impact and stable layout | Get impact from scale contrast, colour and composition. Let blocks grow. If titles swap, stack them in one grid cell so the tallest sets the height |
| Editable content versus a composed layout | Use a preferred slug per slot. If it is gone, use the next published study with the same capability. If there is none, drop the slot with no dead link or substitute from another group. Design for fewer slots, and for none |
| Light hero versus the dark depth theme | Light heroes are allowed. Put any dark artwork in a contained panel with the existing depth classes or tokens |
| Looks like data work versus another generic chart | Let real records and their grouping show analysis. No axes, scores, invented links or sizes that imply volume |
| Creative motion versus reading and clicking | One short entrance, then still. Links do not move |

**One disagreement on selection:** one reviewer wants selection only by capability and list order, with no slugs; others want preferred slugs with spares. The fallback above combines them. It gives control over title length and still survives unpublishing. List order alone cannot control fit.

## 7. Directions to choose from

All three use a light ground, one visible three-line headline at full strength, the same introduction and the same two buttons. All remove the chart, verb tabs, timer and rain background.

### Direction A: Problem atlas (drawn)

- **On screen:** words on the left. On the right, four or five pieces of different sizes in an uneven, editorial composition, not equal cards. Each has a purpose-made, wordless line drawing of one study's problem, its exact title, and an industry or capability micro-label. Examples: matching duplicate records, delivery routes, a part under inspection and a branching price course. Drawings show only what the title or study supports, with no figures.
- **Behaviour:** server-rendered, and each piece links to its study. Each drawing assembles once on entry, with a quiet hover and focus state, then stays still. No carousel. Complete with reduced motion or no scripts.
- **Phone:** single column. The first problem shows whole, drawing and title, with the next one starting below if room allows. The drawing is shallow and shrinks before anything else does.
- **Main risk:** it is the most work, because every preferred and spare study needs a truthful drawing. A fallback without one needs a designed text-only piece. Equal tiles or weak drawings would make it a generic card grid. Fitting long titles at 1366 x 650 is the hardest part.

### Direction B: The sorted work (interactive index)

- **On screen:** words on the left. On the right, all eight capability names form a large composition of unequal fields. Each field holds one mark per published tagged study. One large caption shows the selected study's exact title, industry and link. Field size carries no meaning, and no lines suggest links between studies.
- **Behaviour:** the marks start loose and settle into their groups once. Click, tap or keyboard selects a capability, then steps through its studies. No auto-advance. Server HTML and reduced motion show the sorted state with one study open. A group with no study keeps a link to its capability page and has no marks.
- **Phone:** a two-column, four-row set of names with one title below. Targets should be at least 44px high. The index is about 195px, so the longest title may not fit on the first screen. If long names do not fit, use one column that continues down the page, not hidden sideways chips.
- **Main risk:** it can read as a filter menu or generic dot chart and repeats the capability section below. It shows all eight names but only one study at a time. Weak art direction would hurt it badly.

### Direction C: Problem ledger (type only, smallest)

- **On screen:** words on the left. On the right, a large typographic spread of about five exact titles from different capabilities, with strong differences in scale and spacing, fine rules, small industry labels and restrained cyan. No pictures, chart or cards.
- **Behaviour:** static server HTML, each title a link, with a brief CSS entrance and hover state. No canvas, timer or Motion.
- **Phone:** one whole entry on the first screen, followed by the others in a single column.
- **Main risk:** it may look like the industry rows lower down or a blog list, and may not feel "creative". It needs a composition clearly different from the existing case rows.

### Comparison

These are judgements, not measurements.

| Question | A: Atlas | B: Sorted work | C: Ledger |
| --- | --- | --- | --- |
| Different problems readable at once | Several | One title, eight names | Several |
| Visibly creative | Highest, if drawn well | Medium to high | Lowest |
| Phone fit | Moderate risk | Highest risk | Lowest risk |
| Overlap with lower sections | Low | High | Medium |
| Effort | High: drawings plus layout | Medium to high | Low |
| Upkeep when content changes | Drawings for new picks | Follows tags | Little |

### Considered and set aside

- **Cover collage or shelf:** weak, low-resolution art, with embedded words in some covers.
- **One-at-a-time case spotlight:** hides the range and needs timing controls.
- **Connected capability-to-study map:** hard to align on all screens, and can look like a generic AI network.
- **Dot field of all 57:** repeats the case studies page; its component is tied to that page.
- **Industry map or industry-led layout:** exposes the uneven counts and repeats the industry tabs.
- **Headline over a band of titles:** the clearest headline, but little room for the work and a tag cloud risk.

## 8. Recommendation

**Choose A, with C as its fallback.**

- It shows several different problems at once, needs no interaction, and repeats the lower sections least.
- It answers both "many problems" and "creative". C answers the first more reliably than the second.
- Approve it only if the drawings are accepted as the main work. Draw spares for the most likely substitutions, and design the text-only fallback from the start.
- First make still mock-ups of A with real titles and fonts at 1366 x 650 and 375 x 740, plus a 320px check. If A cannot fit or the drawings look generic, build C.

**This was not unanimous.** Several reviewers favoured a capability-led board or index with real studies, ranging from several cards (structure, readiness) to an index with one study open (design) or sorted fields (inventive). The scope reviewer offered both the ledger, as the baseline, and the drawn atlas, as the creative option. A is the synthesis choice: it keeps the board's several visible studies and replaces equal cards with problem drawings. If the owner values showing all eight capabilities more than showing several studies, choose B.

## 9. Technical notes for the chosen direction

| Area | Note |
| --- | --- |
| Header theme | Set home to `header: "light"` in `lib/routes.ts`. Check the logo, search, burger, open menus and scrolled state. The cyan header button override in `home.css` stays unless testing says otherwise. Review `themeColor` in `app/layout.tsx` as a visual choice |
| Contrast | Light cyan is weak as text on white. One reviewer estimated `#12809E` at about 4.2:1 on `#F2F6F9`, too low for small text. Measure; restyle the outline button and light text |
| Surface | Remove `s-deep` and the dark home hero styles. Keep the global depth tokens, which other surfaces use |
| Fit | Today's `min-height: max(660px, 100svh)` already exceeds 650, and headline size uses width only. Do not clip or force the screen height |
| Phone height | About 160px is free below today's buttons. Reviewers estimate roughly 230 to 320px after tightening, but this is unmeasured. Aim for each headline sentence on one line at 375px (estimated 24 to 26px type) |
| Components | Prefer a server component, with a small client part only if interaction needs it. Existing `SmartLink`, `caseHref`, `Button` and `INDUSTRIES` can be reused. Scope CSS with `:where(.p-index)` |
| Existing art | Reuse a drawing only if its meaning matches the study. The capability drawings are made for dark stages. Story figures belong to their stories |
| Motion | `createStage` pauses canvas work off screen. CSS and DOM loops get no automatic pause, and the global reduced-motion rule does not stop JavaScript timers |
| Shared code | **Keep `lib/canvas/triptych.ts` unchanged:** `components/preview/LiveHero.tsx` uses it. `lib/preview.ts` also uses its types. Stop using it on home only. Keep the `rain` kind, which `/case-studies` uses |
| Old styles | Remove unused `.h-home`, `.verbs` and `.h-home-cap` rules in `home.css` and `globals.css` after checking other uses, including `@keyframes fill`. Keep the general `.note` rule |
| Documents | Update the `CLAUDE.md` statements about the navy home hero, light heroes, home animation label and canvas folder, if that edit is authorised |

If the owner later wants anything to change automatically for more than 5 seconds, it needs a visible pause control, pause on hover, focus, off screen and hidden tabs, no restart after the visitor chooses, and no live announcements.

## 10. Acceptance criteria

The thresholds below are proposals.

1. At 1366 x 650 and 375 x 740, without scrolling, the headline, introduction and main button show fully. Aim for both buttons.
2. At least one whole example with its full title shows on the phone. On desktop, A and C show at least three; B shows all eight names and one whole title. One reviewer proposed three desktop examples for any design, and B as drawn does not meet that.
3. One visible `h1`; all three lines have the same size and strength, each on one line at 1366 and 375px. Decide whether wrapping is acceptable at 320px.
4. No sideways scroll, overlap or clipped text at 320, 375, 768, 900, 901, 1100, 1101, 1220, 1280, 1366 and 1440px. Also try a shorter phone screen (about 375 x 650), 1366 x 600, landscape and 200% zoom, where the page may scroll.
5. Every title matches a published record, every link opens that study, and every new string has a source.
6. It works with: the longest eligible title in every slot, one study removed, a whole capability removed, no capability tags, an empty list and missing Sanity fields. Any cover used has a fallback for a missing or broken image.
7. With reduced motion or no scripts, the whole composition shows at once. Keyboard order follows reading order, focus is visible, hidden items cannot be focused, drawings are hidden from screen readers, and text contrast passes.
8. No `/preview` code is used, and `/preview/a` and `/preview/b` still work.
9. A five-person first-time-visitor check on both screen sizes: at least four say the company does data or AI work for businesses, name two different problems and find the main button. None thinks it only forecasts or sells one dashboard.
10. The owner approves still frames as distinctive. A dark card grid recoloured light is not success.

**How to check:** run `npm run typecheck`, `npm run build` and `npm run verify`. Verify does **not** check layout, contrast or motion, may skip absolute Sanity image URLs, and rewrites `migration/verify.md`. Check layout on a production build with real and fallback fonts, then keyboard, screen reader, reduced motion and no scripts. Check the header at the top, scrolled, with the menu open and after moving between pages. Note Safari, Firefox and real touch devices as unchecked unless tested. `next-env.d.ts` was already modified before this work, so keep it out of the change.

## 11. Decisions for the owner

1. Which direction: A, B or C?
2. Do the three chart captions count as wording that must stay? Suggested: no.
3. Light hero: confirm. Suggested: yes.
4. May the hero use capability names and the "uses" phrases from this rebuild, or only wording from the old live site?
5. Is it acceptable that the hero shows the range of problems and solutions, with products and services left to the header and lower sections?
6. For A: may new drawings be made, with an illustrative label that uses published wording?
7. Should the source title defects ("Al", "Yieldcase") be raised for correction?

## Limits of this brief

Reviewers read code, local data, the two screenshots and some covers. Pixel figures, effort and visual risks are estimates. No design has been drawn or measured. The visitor test has not been run.
