# Update plan: sync to 16-step data and add case studies

Status: waiting for approval. No code has been changed.

## Phase 1 findings

**1. Structure.** Tracked files: `index.html`, `style.css`, `script.js`, `README.md`, `docs/` (build prompt, case studies guide, aesthetics notes, `journey-data.js`, screenshot), `reference/` (static 14-step mockup), `.claude/launch.json`.
`index.html` loads `journey-data.js` then `script.js` with plain `<script>` tags (correct order).
**Problem:** the new data file is at `docs/journey-data.js`, and there is no `journey-data.js` at the repo root. `index.html` points at the root path, so the page currently fails to load its data (blank timeline, console errors).

**2. Architecture check (against the original prompt).** Mostly good already:
- One `renderJourney()` runs on load and after every click. Yes.
- One delegated click listener on `#timeline`. Yes.
- `currentStepId` (progress) is separate from `expandedStepId` (navigation); clicks only change the latter. Yes.
- Focus returns to the toggled button after re-render. Yes.
- Panels use `hidden`, `aria-expanded`, `aria-controls`; current card has `aria-current="step"`. Yes.
- Extra (not in original prompt): `ALL_OPEN` value for "Expand all". Case study state must reset when it is used.

**3. Drift against the new data.**
- Hardcoded step count: `index.html` line 14 says "16 steps" as plain text. It happens to match, but it is not built from data. Progress count, milestone and finish-line logic already use `journeySteps.length`. No other 14s in code (`reference/` mockup and the old build prompt still say 14; both left alone).
- Hardcoded ids: `stepIcons` is keyed by step id 1-16 (already updated for 16), `phaseIcons` includes `brand`. One special case: `if (phase.id === "brand")` adds the swatch strip. Phase blocks themselves are already generic (`phase.stepIds[1] === step.id`), so the Brand block after step 7 will render. "Hardest step" is found by `subSteps.length > 0`, so it follows step 12 without edits.
- `exampleWork`: used in `script.js` lines 159-161 (renders "See an example"), `.example-link` in `style.css`, and `README.md` line 39. The new data has no such field. Today `step.exampleWork !== null` is `undefined !== null`, which is true, so every card would render a broken "See an example" link.
- Content text in code: section labels, "Where this leads", "Paths", milestone messages (encouragement copy, not course content) are in `script.js` as the original prompt specifies. Only the subtitle count needs to move to data.

**4. Other risks with the new data.** 16 cards on a phone is fine (single column, vertical scroll). Current step 11 scrolls to center on load. Phase block after step 7 is handled by existing generic code. Case studies state, once added, must reset in three places that change which card is open: card click, "Expand all", and the step picker.

**5. Instructor edits to keep (not in the original prompt).** Step and phase icon bubbles, banner road SVG, progress count pill, milestone message, finish-line trophy, scroll-reveal, confetti and checkmark pop, "Expand all" button, "Jump to You are here" button, step picker with `?step=N`, arrow/Home/End keyboard navigation, two-tone timeline line, teal accent and brand swatch strip. All stay.

## Phase 2: changes, in order

1. **Move the data file.** `git mv docs/journey-data.js journey-data.js`. Content untouched. Reason: `index.html` loads it from the root; the original prompt lists it as a root deliverable. (The `docs/` copy goes away so there is one source of truth.)
2. **`index.html`.** Give the subtitle paragraph an id and empty it. Reason: build it from `journeySteps.length` in script.
3. **`script.js`, sync work.**
   - Fill the subtitle: `"24 weeks, " + journeySteps.length + " steps. Every step builds something you can show."`
   - Delete the `exampleWork` block.
   - Replace `if (phase.id === "brand")` with a `phaseDecorations` lookup next to `phaseIcons`, so the render loop has no phase-id checks. The swatch strip looks the same.
4. **`script.js`, case studies.**
   - Helper `getApprovedCaseStudies(step)`: `step.caseStudies.filter(item => item.approved === true)`. Used before counting or rendering, so unapproved entries never reach the page.
   - Helper `buildCaseStudiesHtml(step)`: returns `""` when none are approved. Otherwise a toggle button "Students who did this step (N)" (`aria-expanded`, `aria-controls`, panel with `hidden`), then a stack of item buttons: quiet stage label ("Early" / "Mid" / "Final") plus display name. Open item shows, in order, hard part, what they built, advice, then a "See the finished project" link (`target="_blank"`, `rel="noopener noreferrer"`). `null` or empty fields are skipped, including their labels.
   - Insert its output in the panel below the `<dl>`.
   - Extend the single delegated click listener: handle `.case-studies-toggle` and `.case-study-toggle` with `data-` attributes, update `caseStudiesOpenStepId` / `expandedCaseStudyId` (one item open at a time), re-render, and return focus to the toggled button.
   - Reset both variables whenever the step card collapses, a different card opens, "Expand all" toggles, or the step picker changes.
5. **`style.css`.** Remove `.example-link`. Add case study styles: quiet row, lighter nested items (chip tint, thin border, no shadow), small stage tag in navy on chip tint, link in teal, gold focus outline, no white on gold, reduced motion respected. Nothing new for 360px beyond wrapping text.
6. **`README.md`.** Replace the `exampleWork` line with the case studies consent rule; mention `approved`. No other edits.

Commits (on a new branch, `feat-case-studies-sync`): (a) move data file, (b) sync to 16 steps, (c) case studies, (d) README.

## Testing plan
As in your prompt: unapproved file shows no rows; a temporary all-approved copy (kept outside the repo, never committed) shows rows on steps 1, 11, 15 with counts 1, 2, 2; null fields skipped; one item open at a time; focus; `currentStepId` = 5; 360px and 1200px; console clean.

## Decisions I will make unless you say otherwise
- Leave `docs/Journey_Roadmap_Build_Prompt.md` and `reference/` as they are (historical; superseded by your update prompt).
- Keep the brand swatch strip (decorative, instructor-added), just without the id check in the render loop.
