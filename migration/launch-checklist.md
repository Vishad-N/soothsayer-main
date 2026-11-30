# Before the new site replaces the old one

## Security first

- [ ] Have the old server investigated. `/philanthropy/` was reported to serve a gambling page, so treat the
      server, its logins and any passwords reused elsewhere as exposed.
- [ ] Virus-scan the PDFs and pictures in `public/public/`. The migration checks file types and uncompressed
      PDF contents only.
- [ ] Have someone read `/privacy-policy` and `/terms-conditions` against a copy known to be good. They were
      copied word for word from the old server. They also describe the old site (cookies, comments,
      payments), so the client's legal contact should confirm they still apply, now including Formspree,
      Sanity, YouTube and Google Tag Manager.

## Content to decide

- [ ] Read `migration/report.md` and `migration/pages-report.md`.
- [ ] Supply the philanthropy text. Then remove the noindex line in `app/(site)/philanthropy/page.tsx` and
      add the page to `app/sitemap.ts`.
- [ ] Connect the 55 videos through Cloudflare R2 or Cloudinary (`docs/videos.md`). **They stop being available
      when the old server is switched off**, so download them first.

## Setup

- [ ] Follow "Setting up" in `docs/editing.md` (Sanity, import, CORS, webhook).
- [ ] Create three Formspree forms and set the three `NEXT_PUBLIC_FORMSPREE_*` IDs. In Formspree, restrict
      each form to the site's domain, check where notifications go and turn on spam filtering.
- [ ] Set `NEXT_PUBLIC_SITE_URL=https://soothsayeranalytics.com` on the host (and `NEXT_PUBLIC_GTM_ID` if
      wanted). `NEXT_PUBLIC_` values are built in, so deploy again after changing one.
- [ ] Confirm the host runs Node 22.22.2 or newer.
- [ ] Run `npm run build` and `npm run verify`.

## Test by hand

- [ ] **Contact form** (`/contact`): submit empty, then fill it in. Confirm the email arrives, replying to it
      reaches the address you typed, and the subject and page address are included.
- [ ] **Enquiry section** (for example `/corporate-training`): send one.
- [ ] **Case study download:** send the form, confirm the button appears only afterwards and the PDF opens.
- [ ] **Job application:** send one from any job. Confirm every field arrives.
- [ ] With the network switched off, submit a form: your typing stays and the fallback email address shows.
- [ ] **Publish a test blog post** in the Studio. Without deploying, check `/blog`, the post and
      `/sitemap.xml`. Edit it, check again, then unpublish it and confirm it is gone.
- [ ] Close a test job and confirm its address goes to `/careers`; reopen it.
- [ ] **Phones** (a real iPhone and an Android): menu, `/contact`, a job application, a case study, `/videos`
      and `/solutions` tabs. No sideways scrolling.
- [ ] Safari and Firefox on a computer.
- [ ] Keyboard only: tab through one form and the video cards.
- [ ] Play a YouTube video, a podcast and (once hosted) a video file.

## At cutover

- [ ] Keep the old site available, unlinked, until the checks above pass on the new one.
- [ ] After the DNS change, check `/about-us`, `/index.php/careers` and one PDF address.
- [ ] Submit `https://soothsayeranalytics.com/sitemap.xml` in Google Search Console, and use its Security
      Issues and Removals reports to deal with the gambling page.
