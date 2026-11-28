# Build prompt for Claude Code: "Your Journey" roadmap page

## Context
Build a single-page teaching demo and student-facing roadmap for a 24-week AI and Digital Skills bootcamp (virtual class, adult learners). The page shows the course as a vertical timeline of 14 steps, from the first presentation to the capstone, with a "you are here" marker. The goal is to help students who start motivated but lose focus around the middle of the course by letting them see how far they have come and what the finish looks like.

The code will be projected in class and read by beginners, so clarity matters as much as function. It follows the same pattern as the earlier "Shark Tank Showcase" demo: one data array, plain state variables, one render function, event handling.

**Files provided (use them, do not rewrite their content):**
- `journey-data.js` — the source of truth for all content: `journeySteps` (14 steps), `journeyPhases` (5 phases), `rolesNote`, and the state variables `currentStepId` and `expandedStepId`. If anything here conflicts with that file, the file wins.
- `reference/index.html` and `reference/style.css` — a static mockup showing the exact visual target for the cards in each status (completed, expanded, current, upcoming). Match its look.

## Deliverables
At the project root, no frameworks, no build tools, no package.json, no server needed:
- `index.html`
- `style.css`
- `journey-data.js` (as provided, loaded with a plain `<script>` tag before `script.js`)
- `script.js`

It must work by opening `index.html` directly in a browser.

## Architecture (must be visible and traceable in the code)
1. **Data layer** — `journeySteps` and `journeyPhases` in `journey-data.js`. Do not change the shape or text.
2. **State** — two top-level `let` variables, already in `journey-data.js`:
   - `currentStepId` is PROGRESS state. The instructor edits this one number per cohort. It never changes when a student clicks.
   - `expandedStepId` is NAVIGATION state. It tracks which card is open (a step id, or `null` for none). It starts equal to `currentStepId`, so the page opens on "you are here" with that card already expanded.
3. **Render function** — one function, e.g. `renderJourney()`, that builds the whole timeline from the data and the two state variables and writes it into the DOM. The same function runs on page load and on every click. No duplicated or special-cased render logic.
4. **Event handling** — a single click listener on the timeline container (event delegation, because re-rendering replaces the buttons). Clicking a card header sets `expandedStepId` to that step's id, or to `null` if that card was already open (only one card open at a time), then calls `renderJourney()` again.
5. **Styling** — one consistent, mobile-first layout (see below).

Add short comments at each of the five pieces saying what it does and which concept it demonstrates, as inline teaching material.

## Page structure and behavior

**Header banner (text only, no logo):** title "Your Journey" and subtitle "24 weeks, 14 steps. Every step builds something you can show."

**Timeline:** a vertical list of 14 cards with numbered markers and a connecting line, centered in a max-width container (about 40rem). Same single-column layout at every screen size. Do not switch to multiple columns at any breakpoint.

**Step status** (computed in the render function by comparing `step.id` to `currentStepId`):
- `id < currentStepId` → **completed**: solid navy marker with a white checkmark, navy card outline.
- `id === currentStepId` → **current**: gold marker with the step number in navy, gold card outline, and a gold "You are here" tag with navy text.
- `id > currentStepId` → **upcoming**: white marker with gray outline and navy number, gray card outline.
- `step.optional === true` → show a small "Optional" tag (white background, navy text, navy outline) on the card title, in addition to the status styling. A step can be both optional and current.

**Collapsed card:** step title (plus tags) and a chevron.

**Expanded card (when `step.id === expandedStepId`):** show, under the title, a short list of labeled sections:
- "What you make" → `artifact`
- "Why it matters" → `whyItMatters`
- "Skills you practice" → `skills` as small chips
- "Roles that use this skill" → `roles` as chips. Render this label and section ONLY when `roles.length > 0`. Never show an empty label.
- Sub-steps → when `subSteps.length > 0`, show them as a short list (title plus note). Step 10 uses this.
- "See an example" link → only when `exampleWork !== null`.

**Phase blocks ("Where this leads"):** after the last step of each phase (use `stepIds[1]` from `journeyPhases`), render a non-interactive block in the timeline with the heading "Where this leads", the phase's `leadsTo` sentence, its `roles` as chips, and its `paths` as chips under a separate small label "Paths" (use a different chip style, e.g. outlined, so they read as paths, not jobs). Omit the roles or paths section when its array is empty. Style the block quietly (light navy tint background `#E8EDF4`, navy text) so it does not compete with the step cards.

**Roles note:** render `rolesNote` exactly as written, once, in small text near the bottom of the timeline. Do not reword it, repeat it, or soften or strengthen it.

**On load:** the page renders with the current step expanded, and the current step is scrolled into view (center of the viewport). Use `behavior: "auto"` if the user prefers reduced motion.

## Accessibility (keep it basic and correct)
- Each card header is a real `<button>` with `aria-expanded` and `aria-controls` pointing at its panel; collapsed panels use the `hidden` attribute.
- The current step's card gets `aria-current="step"`.
- Because re-rendering replaces the DOM, after each click move keyboard focus back to the toggled step's button.
- Visible focus style (gold outline). Checkmarks and decorative markers are `aria-hidden`; the status must also exist as text for screen readers (e.g. visually hidden "Completed", "Current step", "Upcoming").
- Honor `prefers-reduced-motion` (no chevron transition).
- Every `<img>`, if any are added later, needs a descriptive `alt`. (The current design has no images.)

## Visual style
Match `reference/style.css`. Light mode only, professional tone, system font stack, no external fonts.

| Color | Hex | Usage |
|---|---|---|
| Navy | `#0B2545` | Header, completed markers and outlines, text |
| Gold | `#C9A227` | Current step marker, outline, and "You are here" tag |
| White | `#FFFFFF` | Background |
| Gray line | `#C5CBD3` | Upcoming outlines, timeline line |
| Chip tint | `#E8EDF4` | Skill and role chips, phase blocks |
| Muted text | `#3A4B63` | Body text on white |

**Contrast rule:** white text on navy, navy text on gold. Never white text on gold.

## Code quality (this is for teaching)
- Clear, descriptive names: `journeySteps`, `currentStepId`, `expandedStepId`, `renderJourney`, and so on. No abbreviations.
- Build the DOM with straightforward, readable code (template strings assigned to `innerHTML` are fine). Escape nothing that comes from outside, because all content is hardcoded in the data file; add a one-line comment noting that content comes from the data file only.
- Keep it small enough for a beginner to read start to finish in one sitting. No helper libraries.

## Content rules (do not break these)
- Do not edit, reword, add, or remove any text in `journey-data.js` (step text, role names, phase text, `rolesNote`). The instructor owns the content.
- Do not add student names, photos, or personal stories. `exampleWork` stays `null` until a student has given explicit consent.
- Do not present roles as promises. The roles wording stays exactly as in the data file ("Roles that use this skill", "Where this leads", "Paths").

## Out of scope
Backend or persistence, login, a Previous/Next stepper, a progress bar (the gold "You are here" marker is the progress cue), dark mode, animations beyond the chevron rotation, external fonts, JSON/fetch data loading, multi-page navigation.

## Acceptance checklist
- [ ] Opening `index.html` directly in a browser shows the header banner and all 14 steps, with step 9 (the current value) highlighted gold, tagged "You are here", and already expanded.
- [ ] Steps 1-8 show as completed (navy marker with a checkmark); steps 10-14 show as upcoming (gray outline).
- [ ] Steps 3, 4, 5, and 9 show an "Optional" tag; step 9 shows both "Optional" and "You are here".
- [ ] Clicking a collapsed card opens it and closes any other open card; clicking an open card closes it, leaving none open.
- [ ] Changing `currentStepId` in `journey-data.js` (for example to 5) and reloading moves the gold marker, the completed/upcoming split, and the initially expanded card.
- [ ] The same render function runs on page load and on every click (no duplicated render logic).
- [ ] Step 8's expanded card shows its artifact (About and Contact pages with a form and validation), why it matters, and four skill chips, matching `reference/`.
- [ ] Step 10's expanded card lists its three sub-steps. Cards with no roles show no empty "Roles that use this skill" label.
- [ ] A "Where this leads" block appears after steps 2, 5, 10, 12, and 14, with roles and, where present, a separate "Paths" group (Present and Career phases). The Career block has no roles section, only Paths.
- [ ] `rolesNote` appears exactly once, with its original wording.
- [ ] Layout is a single stacked column at narrow (mobile) and wide (desktop) widths; no horizontal scrolling at 360px.
- [ ] Gold elements use navy text, not white.
- [ ] After clicking a card with the keyboard (Tab, then Enter or Space), focus stays on that card's button.
- [ ] No console errors, no external dependencies, no local server required.
