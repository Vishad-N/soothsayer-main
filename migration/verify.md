# Verification of the production build

Run by `scripts/verify.ts` against a local `next start`. **1 failures.**

| Check | Checked | Failed |
|---|---|---|
| Every address in the CSV answers: 200, or one permanent redirect to a 200 page | 158 | 0 |
| The CSV holds the expected number of rows for each action | 5 | 0 |
| /index.php addresses arrive in no more than two permanent hops | 4 | 0 |
| Unknown addresses return 404 | 5 | 0 |
| No rendered link, image or form points to soothsayeranalytics.com | 18922 | 0 |
| Each page has exactly one h1 | 146 | 0 |
| Every new-tab link has rel="noopener noreferrer" | 1005 | 0 |
| Each page's canonical address is on the production domain | 144 | 0 |
| No internal link or #anchor is broken | 426 | 0 |
| Every picture on this site loads | 190 | 0 |
| Every picture in the project is WebP, apart from the browser icon and one file kept at an old address | 195 | 0 |
| The links to other domains are present, with the right target | 15 | 1 |
| Every YouTube video and video file on the old pages is still on its page | 113 | 0 |
| Migrated content has no flagged spam terms, script tags, handlers or script links | 272 | 0 |
| No article body carries the old site's list of other posts | 81 | 0 |
| The sitemap and robots.txt use the production domain and list every public page | 279 | 0 |
| The studio and the previews are noindex | 3 | 0 |
| The webhook accepts a correctly signed call and refuses any other | 2 | 0 |

## The links to other domains are present, with the right target

- /: Dr. Lloyd Colegrove to https://www.youtube.com/watch?v=i9s4V7prMOA&feature=youtu.be, new tab (0 found)

## Not covered here

- Whether the forms deliver to Formspree, and whether publishing in the Studio updates the live site. Both need the real accounts.
- Links to other sites are checked for presence and target, not visited.
- Layout on real phones and in Safari and Firefox.
- The video files, which are not hosted yet.
