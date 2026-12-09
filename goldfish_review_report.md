# Goldfish Annotated Review Report

Status: resolved (auto accept, 1 December 2026). All proposed fixes were applied to the document, including the nits marked as worth doing. E1 stays open for the owner. Two nits were declined. Finding 5 changed in one way: the cookie notice was added to the site at the owner's request. The revised document has not been reviewed again.

**Target:** `migration/home-content-parity.md` (full file). Round 1, 1 December 2026.
**Reviewers:** `codebase_details` (implementation-readiness standard) and `comprehension` (zoom-out standard). Both completed. Overlapping findings are merged.
**Round result:** not clean (Blockers and Majors are open). The document has not been edited.

## Needs your knowledge (ESCALATE)

### [E1] [comprehension] - Severity: Blocker
*   **Affected Scope:** whole document
*   **Discrepancy Description:** It does not say what must be approved, who decides, or whether the client has agreed to the pop-up.
*   **Rationale:** The reader cannot approve against a list of facts.
*   ***AI Suggestion:*** ESCALATE
*   ***Justification:*** Only you know who approves, whether the client has agreed, and who supplies the Formspree ID and by when.
*   ***Proposed Edit:*** Once known, add a "Decisions needed" list: the odd spellings; optional form fields; the footer; shorter capability text on other pages; client names instead of logos; drawings instead of photos; drawing keys and numbers; the pop-up and how often it returns; the Formspree ID.

## Fixed in code during this round

These were real defects in the page, not only in the document.

*   **[codebase_details, Blocker] Grace period after a page change did not apply.** `ConsultPrompt.tsx` now restarts its timer on every page. Tested by following a link: closed 3 s after arrival, open by 6.5 s.
*   **[codebase_details, Major] "Stops after sending" failed when browser storage was off.** The sent state is now also held in memory. Not tested: the form cannot send without a Formspree ID.
*   **[found while checking comprehension M7 and codebase N3] Wrong field label.** The original's "Schedule a consultation" form labels its last field "Message" and requires only name, email, phone and company. "What are you interested in ?" belongs to its other form, "Reach Out To Us". The label is now "Message". The reviewers did not have the original's form markup.

## Prioritized Findings & AI Suggestions

### [1] [codebase_details + comprehension] - Severity: Blocker
*   **Affected Scope:** [lines 7, 11](migration/home-content-parity.md#L7-L11) (Rule, Check)
*   **Discrepancy Description:** The check's result does not follow from its stated method. Five DARWIN panels and seven capability descriptions are hidden at any one time on desktop, and the form is only in the page once opened.
*   **Rationale:** An owner cannot trust "150 of 150" as described.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. The script read all text in the page, including text hidden by CSS; it left out only drawings, screen-reader-only text and items marked hidden from screen readers. The later run opened the pop-up and added its text.
*   ***Proposed Edit:*** State exactly that method, and that it checks presence, not what is visible at first.

### [2] [codebase_details] - Severity: Major
*   **Affected Scope:** [lines 59-69](migration/home-content-parity.md#L59-L69) (Differences that remain)
*   **Discrepancy Description:** On desktop only 1 of 8 capability descriptions and 1 of 6 DARWIN entries show until the visitor hovers or clicks.
*   **Rationale:** You asked for the same content with new visuals; content behind interaction is a difference.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. Whether to show them all at once is also a design choice for you.
*   ***Proposed Edit:*** Add it under "Differences that remain".

### [3] [comprehension + codebase_details] - Severity: Blocker
*   **Affected Scope:** [lines 11, 17](migration/home-content-parity.md#L11-L17)
*   **Discrepancy Description:** Nothing shows that no wording was added, and client names (images on the original) are outside the 150 lines.
*   **Rationale:** "Word for word" is not fully supported.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. The 65 names were compared separately with the original's logo descriptions (one renamed to "American Signature Furniture"); the codebase reviewer repeated this and it matched.
*   ***Proposed Edit:*** Record the name check, say that additions were not machine-checked, and list the known ones (finding 4).

### [4] [codebase_details + comprehension] - Severity: Major
*   **Affected Scope:** [lines 59-69](migration/home-content-parity.md#L59-L69)
*   **Discrepancy Description:** Unlisted additions: the "AI" label in the competency drawing, the large D-A-R-W-I-N letters, form messages ("(optional)", errors, thank-you and sending states). The four drawing keys are not all named.
*   **Rationale:** The client should see every added word.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:*** List them.

### [5] [codebase_details + comprehension] - Severity: Major
*   **Affected Scope:** [lines 3, 59-69](migration/home-content-parity.md#L59-L69)
*   **Discrepancy Description:** The original also has a floating "How can we help you?" button opening a "Reach Out To Us" form, a cookie notice, and a header. None is mentioned. The redesign has no cookie notice.
*   **Rationale:** These may matter to the client, the cookie notice especially.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. Whether to add a cookie notice is your decision.
*   ***Proposed Edit:*** List all three under "Not compared" and note that the notice is missing.

### [6] [codebase_details + comprehension] - Severity: Major
*   **Affected Scope:** [lines 32-50](migration/home-content-parity.md#L32-L50) (Consultation pop-up)
*   **Discrepancy Description:** "Other pages are unchanged" hides that the pop-up runs on most pages. Timing terms are unclear. With no Formspree ID nothing can be sent, so nothing stops the pop-up. There is no way to open the form on purpose.
*   **Rationale:** The client could approve a home-page change without knowing it is site-wide.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. The 30 seconds starts on the first page that allows the pop-up and is counted per browser tab. No button opens it; "Get in touch" goes to `/contact`.
*   ***Proposed Edit:*** Say all of this plainly, and correct "Other pages are unchanged" to cover page content only.

### [7] [codebase_details] - Severity: Blocker
*   **Affected Scope:** [line 7](migration/home-content-parity.md#L7)
*   **Discrepancy Description:** Much of the wording is in neither file named (results, competency domains, AuGENT features, form, consent, client names).
*   **Rationale:** Someone changing wording would look in the wrong place.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:*** List each section's file.

### [8] [comprehension] - Severity: Major
*   **Affected Scope:** [lines 59-69](migration/home-content-parity.md#L59-L69)
*   **Discrepancy Description:** The form comparison and link targets are not shown. "Original requires every field" is wrong.
*   **Rationale:** The reader cannot judge either.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid; see "Fixed in code" for the true form fields. Link targets have not been compared one by one.
*   ***Proposed Edit:*** Replace the sentence, and add a table of old and new links or mark links as unchecked.

### [9] [comprehension] - Severity: Major
*   **Affected Scope:** [lines 3, 61](migration/home-content-parity.md#L61)
*   **Discrepancy Description:** "Hero: not compared or changed" reads as if the hero matches the original. It was redesigned, and the original's slider slides and links are not in it.
*   **Rationale:** Approval could be taken to cover the hero.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:*** Say the hero was redesigned separately, differs from the original, and is outside this comparison.

### Nits
*   ***DECLINE:*** moving developer file names to a separate note; the repeated mention of removed case study rows.
*   ***PROPOSE FIX (worth doing with the rest):*** define "Before this change"; note that the check ignores capitals; explain each odd spelling; name the three promises; list podcast portraits and the closing map among replaced images; note that the capability "Learn More" button moved below the cards; name the Formspree setting; note client names scroll as a moving strip.

## Also changed since the reviewed version
The competency layout, the Strategy & Blueprint layout, the closing section and the hero's pointer movement changed visually. Wording was rechecked afterwards: 150 of 150 lines, including the pop-up.
