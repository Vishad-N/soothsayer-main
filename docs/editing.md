# Editing the website

Case studies, blog posts, media articles and job openings are edited in the Studio at
**`https://soothsayeranalytics.com/studio`**. Sign in with the account you were invited with. Editors need the
**Administrator** role: Sanity's Free plan has only Administrator and Viewer.

> **The dataset is public.** Anyone can read what is published in it, including uploaded files. Never put
> anything private in the Studio. Form submissions are not stored there; they arrive through Formspree.

## Publish something

1. Pick a type in the left column, then choose **Create new** (the pencil icon).
2. Enter the **Title**, then select **Generate** beside **Address (slug)**.
3. Fill in the other fields and write the **Body**.
4. Select **Publish**. The website updates on the next visit to the page, usually within a few seconds.
   If it has not, reload once; at the latest it updates within an hour.

To take something down, open it and choose **Unpublish** from the menu beside the Publish button.

## Rules that matter

- **Do not change the address (slug) of a published item.** Links to it will stop working. If it has to
  change, ask a developer to add a redirect.
- **Links:** for a page on this site, write the path, such as `/contact`. For another site, write the full
  `https://` address.
- **Pictures:** add a short description for people who cannot see them. Use JPEG, PNG or WebP.
- **Headings:** use *Heading*, then *Subheading*. Do not use bold text as a heading.
- **YouTube:** add a *YouTube video* block and paste the video's link.

## Case studies

- **Short title for lists** is used in lists and on the dot field of the case study page.
- **Industry** decides which filter and industry page show the study.
- **Position in lists:** smaller numbers come first.
- **PDF:** uploading one adds the download form to the page. The download button appears after the form is
  sent, but **anyone who has the file's address can open it**, so upload only material you could publish.
- Several pages feature particular studies (the home page, the industry pages, `/bespoke-ai`, `/augent` and
  the capability pages). An unpublished study simply drops out of those lists.

## Blog posts and media articles

The **Publication date** sets the order, newest first. The home and About pages show a hand-picked list of
announcements, so a new media article appears on `/media` but not there.

## Job openings

- **Location filter** decides which button on the careers page shows the job.
- **Departure board label** is the short name on the board: capitals, 24 characters at most.
- **To close a job, switch off "Open for applications" and publish.** It leaves the careers page and its
  address sends visitors to `/careers`. Switch it on again to reopen it. Do not delete it.

---

## Setting up (developers, once)

1. Create a Sanity project and a dataset called `production`.
2. In `.env.local` set `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` and
   `SANITY_API_WRITE_TOKEN` (an API token with write access).
3. Import the content: `npm run migrate`. Running it again creates no copies and leaves existing documents
   alone. `npm run migrate -- --overwrite` replaces them and **discards editors' changes**.
4. **Import before** setting the project ID on the host. With a project ID set, the site reads only Sanity,
   so an empty dataset gives an empty library.
5. In Sanity's project settings, under **API > CORS origins**, add the site's address (and
   `http://localhost:3000` for local work) with credentials allowed.
6. Under **API > Webhooks**, add a webhook:
   - URL: `https://<site>/api/revalidate`
   - Dataset: `production`; trigger on **create, update and delete**
   - Filter: `_type in ["caseStudy", "blogPost", "mediaArticle", "jobOpening"]`
   - Projection: `{_type}`
   - Secret: the same value as `SANITY_WEBHOOK_SECRET` on the host
7. On the host set the project ID, dataset and webhook secret, then deploy once. The write token is not
   needed on the host.

While no project ID is set, the site reads the copy in `content/`, which `npm run migrate -- --dry-run`
writes.
