# Home page content: original site and redesign

Compared on 1 December 2026 with https://soothsayeranalytics.com/ (page text only). This covers the home page below the hero. The hero was left out of this comparison at the owner's request. Since then, at the owner's request, its headline changes through the original's six slides, with their words broken into three lines and a "Learn more" link for each (`lib/hero-slides.ts`). On this site those links go to `/services`, `/gen-ai-for-business-transformation`, `/bespoke-ai`, `/strategy-blueprint`, `/data-science-consulting` and `/contact`. The original's slide pictures are not used. The rest of the hero (introduction, two buttons, three captions and animation) is the redesign's own and is not covered here.

"Original" means the live site. "Before this change" means the redesign as it stood before this comparison.

## Rule

The redesign changes how the home page looks, not what it says. The wording below the hero follows the original word for word. The additions and differences are listed further down.

## Check

- **What was checked:** 150 lines of text from the original, from "Companies we have helped" to the end of the "Schedule a consultation" form. The footer, images and link addresses were left out. All 150 were found in the redesign.
- **How:** a script read all the text in the page below the hero, including text that is not visible until a visitor hovers or clicks. It left out drawings, text meant only for screen readers and items hidden from screen readers. It then opened the consultation window and added its text.
- **What the match ignores:** capital letters, straight or curly apostrophes, and line breaks within a sentence. For example, "Get in touch" has one capital here; the original's page source has "get in touch". How the original styles it on screen was not checked.
- **What it does not show:** order, link targets, form fields, what is visible at first, or whether any wording was added. Additions were not checked by script; the known ones are listed below.
- **Client names:** the original shows them as pictures, so they are not among the 150 lines. All 65 were compared separately with the descriptions of the original's logo pictures and match. One was renamed to match: "American Signature Furniture".

## Sections, in the original's order

| # | Section | Before this change | Now |
| --- | --- | --- | --- |
| 1 | Companies we have helped | 10 names, no link | All 65 names, scrolling in a moving strip, and "Learn more" |
| 2 | Results That Matter | Different labels and an added introduction | Original figures and labels |
| 3 | Bespoke AI Solutions: eight capabilities | Titled "Eight ways we apply AI"; rewritten descriptions; no button | Original title, subtitle, names, descriptions and "Learn More". The button now follows the capabilities; in the original it comes before them |
| 4 | Bespoke AI Solutions: Customized Development, ROI Focused, Seamless Integration | Missing | Restored |
| 5 | AuGENT | Different heading, text and feature names | Original, including "Key Features include" and "Activate Intelligence With Impact" |
| 6 | Building Digital Competency | Rewritten domains with added descriptions | Original introduction, six domains and closing line |
| 7 | Intelligent Document Processing | Rewritten steps; added case study rows | Original text and five steps |
| 8 | Strategy & Blueprint | Missing | Restored |
| 9 | Responsible AI by Design | Rewritten | Original text and six DARWIN lines |
| 10 | Podcasts | Titled "SoothSight podcast"; guest names only | Original heading, episode titles, guests and roles |
| 11 | Connect with Us | Different heading and text; two buttons | Original heading and one "Get in touch" button |
| 12 | Schedule a consultation | No form on the home page | In a pop-up window, not in the page (requested by the owner) |

## Consultation pop-up

The original shows this form in the home page. At the owner's request the redesign shows it in a window instead. **The window is not limited to the home page.** It runs on every public page except `/contact`, `/privacy-policy`, `/terms-conditions` and the `/preview` pages.

- **When it opens:** 30 seconds after a visitor reaches the first page that allows it, counted separately in each browser tab. It opens again 180 seconds after each time it appears, or 30 seconds after it is closed if that is later. After a page change it waits at least 5 seconds.
- **When it waits:** while a form field is selected, while search or the phone menu is open, and while the tab is in the background.
- **When it stops:** after an enquiry sent from the window has been accepted by the form service. The browser remembers this. If the browser does not allow that, it is remembered until the page is reloaded.
- **It cannot stop yet:** the form cannot send until its Formspree setting (`NEXT_PUBLIC_FORMSPREE_CONTACT_ID`) connects it to the service that delivers enquiries. A visitor who presses Submit before then sees a message that the form is not connected, and the window keeps returning.
- **Closing:** the close button, the Escape key or a click outside it. What was typed stays until the page is reloaded.
- **Opening it on purpose:** no button or link opens it. "Get in touch" goes to the `/contact` page.

## Cookie notice

The original shows "This site uses cookies to improve your site experience, Click here to read our privacy policy." with an "Okay" button and a link to its privacy policy. The redesign now shows the same words, link and button on every public page, as a small card in the lower left corner. It stays away after "Okay" is pressed, if the browser can remember it. No separate cookie policy page or link was found on the original home page. The redesign's privacy policy includes the section about cookies.

The notice only informs. It does not ask for consent before cookies are used or switch any off. Google Tag Manager, if it is set up later, would load whether or not "Okay" has been pressed. Only the original home page was read for this notice.

## Removed, because the original home page does not have them

- "From raw data to a system in daily use" (four delivery stages)
- "Work grounded in your industry" (industry tabs)
- "Your team learns while the work gets built" (training)
- "News and partnerships" and "Common questions"
- Case study rows under document processing

Apart from the consultation pop-up and the cookie notice, which appear across the site, the content of other pages is unchanged by this comparison work.

## Kept as the original spells it

- "Responsible AI is nota slogan." (probably "not a")
- "Al's Impact & The Regulatory Response" (the second letter is an L; probably "AI's")
- "Dr Lloyd colegrove" (the surname has no capital, and "Dr" has no full stop, unlike "Dr. Soumitra Dutta")
- The responsible AI paragraph has no final full stop.

## Added in the redesign

- **Results drawings:** the keys "1 coin = $1M", "1 tile = 1%", "1 block = 1x" and "1 seat = 100 people".
- **Competency drawing:** "AI" at its centre, and the numbers 1 to 6.
- **Document processing:** the steps are numbered 1 to 5.
- **DARWIN:** the six large letters D, A, R, W, I and N.
- **Form messages:** "(optional)" and the mark for required fields, error messages, the "Sending…" and "not connected" or failure messages, "Your enquiry has been sent", and "Thank you. We will reply to the email address you gave."

## Differences that remain

- **Shown on hover or click:** on a wide screen, only one of the eight capability descriptions and one of the six DARWIN entries show at a time. The others appear when the visitor hovers over or selects them. In the original's page text they are ordinary text.
- **Client logos:** the original shows logo pictures; the redesign shows the names as text.
- **Pictures:** the redesign's drawings replace the original's section photographs. Sound-wave drawings replace the four podcast guest portraits and play icons, and a city drawing replaces the closing map. The capability icons and list check marks were replaced or removed.
- **Form:** both versions require name, email, phone and company, and leave job title and message optional. Labels are shown above the fields. The original's other form details, such as how it blocks spam, were not compared.
- **Links:** "Learn more" under the client names goes to `/about#clients` (original: `/about-us#clients`), the capability section's "Learn More" to `/bespoke-ai` (original: `/bespoke-a-i-solutions`) and "Get in touch" to `/contact` (original: `/contact-us`). Each capability links to its own page. The AuGENT, document processing, digital competency, responsible AI and four podcast links match the original (checked by script). The capability links were not compared with the original one by one.
- **Capability text elsewhere:** the menu, the `/bespoke-ai` page and the capability pages keep their earlier short descriptions.
- **Footer:** not changed. It is shared by every page, and its columns and links differ from the original's.

## Not compared

- The hero, header and menu.
- The original's floating "How can we help you?" button, which opens a second form titled "Reach Out To Us". The redesign has no such button.
- Page title and search description.

## Where the wording is kept (for developers)

| Wording | File |
| --- | --- |
| Section headings, introductions, closing heading | `app/(site)/page.tsx` |
| Capabilities, three bespoke items, strategy, document steps, DARWIN, podcasts | `lib/home-content.ts` |
| Client names | `lib/data.ts` (arranged for the home page in `lib/home-content.ts`) |
| Results figures, labels and keys | `components/home/Results.tsx` |
| Competency domains | `components/home/CompetencyWheel.tsx` |
| AuGENT features | `components/home/AugentShowcase.tsx` |
| Consultation form | `components/forms/ConsultDialog.tsx`, `LeadForm.tsx`, `parts.tsx` |
| Cookie notice | `components/layout/CookieNotice.tsx` |

The delivery drawing's files (`components/home/Pipeline.tsx` and `PipelineScenes.tsx`) are still in the repository; the home page no longer uses them.
