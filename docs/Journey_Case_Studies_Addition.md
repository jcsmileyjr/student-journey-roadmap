# Journey Roadmap Addition: Student Case Studies

_Status: UI design decided (2026-11-28), not yet built. Deferred from v1 of the roadmap page. Build after the first version is live and at least a few students have agreed to be featured. Candidate entries have been drafted; consent and each student's review of the wording are still pending._

## Summary
Attach short case studies of past student work to selected steps of the "Your Journey" roadmap page, for example linking the AI hackathon step to past hackathon projects. Each case study is a few lines, not a full write-up: what the student built, where they started, what was hard, and what they'd tell a student at that step.

## Goal
Make the finish concrete. Students in the middle of the course can see that the work at the next steps has been done by people like them, which is the most direct answer to the mid-course motivation dip the roadmap is meant to address.

## Objectives
1. Show real examples at the steps where students struggle most, not at every step.
2. Show a range of work, including early and simple versions, so students who are behind don't read the examples as "everyone else is better."
3. Give the instructor a reusable way to answer "what does a good one look like?" that grows each cohort.
4. Keep every example consented to and easy to remove.

## Why
- A peer example is more convincing than an instructor's description.
- A case study can show the messy middle (first version, what got them stuck, what changed), which is what a student at steps 9 and 10 needs.
- It reduces re-explaining each cohort and helps define what "good" means at each step.

## Audience
- **Students** in the bootcamp, mostly adult learners (justice-impacted), viewing on laptops, phones, or a projected screen. Their reaction matters most, especially for students who are behind.
- **Instructor**, who selects, writes up, and maintains the examples.
- **Featured students**, who must opt in and can withdraw.

## Where it fits
Highest value: step 8 (multi-page site with a validated form), step 9 (AI hackathon), step 10 (Supabase features), step 13 (capstone). Lower value: early steps (slides, pitch, business card), where students are already succeeding. Aim for 1-2 examples per chosen step, not full coverage.

## How it fits the current design
- The roadmap data file already has an `exampleWork` field on each step, currently `null`. It would grow into a `caseStudies` array (empty by default).
- Inside an expanded card, show a collapsed "Students who did this step" row only when the array has items (see "UI design" below). Never show an empty label, the same rule as the roles section.
- Each item shows the short fields from the template below, plus a link to the finished project (not the code).
- When built, update the Journey build prompt: replace the `exampleWork` rule with the `caseStudies` rule, and add acceptance checks for it.

Suggested data shape:

```js
caseStudies: [
  {
    id: "hackathon-2026-a",
    title: "A short, plain description of the project",  // main label on the collapsed item
    stage: "final",                    // "early" | "mid" | "final"
    built: "A short plain-language description of what they made.",
    hardPart: "What got them stuck, and how they got past it.",
    advice: "What they would tell a student at this step.",
    link: "https://example.com/project"  // finished project only, not code
  }
]
```

## UI design (decided 2026-11-28)
Same page as the roadmap, no new routing. A student sees the example next to the step they're working on, which is when it helps most. A separate gallery page is a possible later addition if the library grows past three or four examples per step.

| Decision | Choice |
|---|---|
| Placement | Inside the expanded step card, below the existing details |
| Collapsed row | A clearly clickable full-width button inside the expanded card: light tint background, navy outline, navy semibold text, chevron, minimum 44px tall. No gold. The count on the step card header stays muted. |
| Multiple examples | Stacked as small collapsed items, one open at a time |
| Card indicator | A quiet text label ("1 example" / "N examples") on the right side of the step card header, shown only when the step has approved case studies, in every status and in both open and closed states. Plain text, not clickable |
| Item, collapsed | Stage tag ("Early," "Mid," or "Final") plus the project title. No student name or byline is shown anywhere |
| Item, open (order) | 1. The hard part (leads). 2. What they built. 3. Their advice. 4. "See the finished project" link |
| Lead with the hard part | The struggle is the most relatable for students who feel stuck or behind |
| Project link | Opens in a new tab (`target="_blank"` with `rel="noopener noreferrer"`), so the roadmap stays open |
| Stage label | Shown as a quiet tag, so students know they may be seeing an early version, not only polished work |
| Missing fields | Any field that is `null` is skipped. Never render a blank or an empty label |
| Accessibility | Real buttons with `aria-expanded` and `aria-controls`; focus returns to the toggled item after re-render, the same as the step cards |
| Styling (suggested default, not yet confirmed) | Same navy, gold, and chip-tint palette. Nested items lighter than the step cards so they don't compete |

## Build prompt changes (when built)
Changes to make in `Journey_Roadmap_Build_Prompt.md` and `journey-data.js`:
- **Data file:** replace the `exampleWork` field on each step with `caseStudies: []`, using the data shape above, and update the field guide comment.
- **Remove the old rule:** the `exampleWork !== null` "See an example" link in the expanded card is replaced by the case studies row.
- **Add page behavior:** the collapsed "Students who did this step (N)" row, the stacked collapsed items, the open-item field order, null-field skipping, and the new-tab link.
- **State:** add two variables, one for which step's case studies row is open (a step id or `null`) and one for which item is open (an item id or `null`). Reset both when the step card collapses or a different card opens.
- **Content rules:** change "exampleWork stays null until consent" to "caseStudies stays empty until a student has given explicit consent."
- **Acceptance checks to add:**
  - A step with no case studies shows no row and no empty label.
  - A step with case studies shows the row with the correct count.
  - Opening the row shows collapsed items; opening one item closes any other.
  - A case study with a `null` hard part or advice skips that section and shows no blank.
  - The project link opens in a new tab and the roadmap stays open.
  - Keyboard focus stays on the toggled item after it opens or closes.
  - No student name appears unless the data file has it.

## Rules
- **Consent first.** No work, name, photo, or story appears without a clear yes from that student. Keep the consent record outside the page (instructor-only), and honor a request to remove an example right away.
- **No names shown.** Collapsed items show the stage tag and the project title only. No student name or byline appears on the page.
- **Titles describe the project in plain words.**
- **Show a range.** Include at least one early or simple example per featured step, not only standouts.
- **Link to the product, not the code.** This reduces copying and keeps students building their own idea.
- **Plain language, short.** If a case study takes more than about 30 seconds to read, shorten it.
- **No promises.** A case study says what one student did. It doesn't say what will happen for anyone else.

## Risks and how to handle them
| Risk | Handling |
|---|---|
| Students who are behind compare themselves to polished work | Include early and mid-stage examples, and the "hard part" field |
| Student later wants their work removed | Keep consent record, make removal a one-line data change |
| Copying instead of building their own idea | Link to the finished project, not the code |
| Maintenance burden | 1-2 examples at a few steps; add a few each cohort |
| Privacy or sensitivity for justice-impacted students | Opt-in only, name control, never required |

## Open questions
- Which steps get examples first? Candidates drafted so far: step 1 (early), step 9 (two hackathon projects), and step 13 (two capstones). Steps 8 and 10 have none yet.
- Are the hackathon quiz and one of the capstones by the same student? (Both web addresses share a username, but the notes don't say.) If so, one consent conversation covers both.
- How will consent be collected (a short form after each cohort's presentations)?
- Do examples live in the data file, or in a separate file the instructor edits?
- Should featured students be able to review their own case study before it goes live?

## Next steps (when ready)
1. Pick 3-5 candidate projects from past cohorts, mixing early and final work.
2. Ask each student for consent using the line below.
3. Fill in one template per project.
4. Add `caseStudies` to `journey-data.js` and update the build prompt.

---

# Case Study Template

Copy this for each project. Keep each answer to one or two sentences.

```
Step: __ (e.g., 9, AI Hackathon Project)
Stage shown: early / mid / final
Title: ____ (a short, plain description of the project)

What they built (1-2 sentences, plain language):

Where they started / what was hard (1-2 sentences):

What they'd tell a student at this step (1 sentence):

Link to the finished project (not the code):

Consent confirmed: yes / no     Date: ____     (instructor record, not shown on the page)
```

## Example (fictional, to show length and tone)
```
Step: 8, Multi-Page Website with a Form
Stage shown: mid
Title: A lawn care site with a form that checks your answers

What they built: A three-page site for a lawn care side hustle, with a contact form
that tells you when a field is missing or an email looks wrong.

Where they started / what was hard: My first form accepted anything, even an empty
message. Getting the error messages to show up in the right place took a few tries.

What they'd tell a student at this step: Test your form with bad answers on purpose.

Link: (finished site)

Consent confirmed: yes     Date: ____
```

## Short consent line (draft)
"I'm choosing to let my instructor feature my project, as described above, as an example for future students on the course roadmap page. I can ask to have it taken down at any time."


// Belongs under step 1 (Google Slides Presentation) in journey-data.js.
// Do not publish until consent is confirmed (see below).
{
  id: "slides-cohort6-octopus",
  title: "An octopus slide deck turned mini-documentary",
  stage: "early",                   // made in Week 2 of the course
  built: "Turned a simple slide deck about octopuses into a mini-documentary, with water-themed audio, polished narration, and AI-assisted research. He also spent time teaching fellow students.",
  hardPart: null,                   // TODO: ask him. Not in the notes.
  advice: null,                     // TODO: ask him. Not in the notes.
  link: "https://docs.google.com/videos/d/1TcxXS0WE_pwkM0o5F8KbCM1KLZqFpPmnjUYvFI7VsDw/play"
}
// Belongs under step 9 (AI Hackathon Project) in journey-data.js.
// Do not publish until consent is confirmed.
{
  id: "hackathon-cancan-calm-corner",
  title: "12 calming mini-apps, installable on a phone",
  stage: "mid",                     // based on step 9's place in the course; adjust if needed
  built: "Built a mental-wellness app during the AI hackathon with 12 anxiety-soothing mini-apps, from guided breathing to a 'Brain Gym' that turns anxious thoughts into kinder ones. She made it installable on a phone as a PWA, and her nieces and nephews are already using it.",
  hardPart: null,                   // TODO: ask her. Not in the notes.
  advice: null,                     // TODO: ask her. Not in the notes.
  link: "https://c34139087-cancan.github.io/Cancan-s-Calm-Corner/"
}
// Belongs under step 9 (AI Hackathon Project) in journey-data.js.
// Do not publish until consent is confirmed.
{
  id: "hackathon-vibe-check-roast",
  title: "An AI quiz that roasts you",
  stage: "mid",                     // based on step 9's place in the course; adjust if needed
  built: "Built 'Vibe Check: The Roast Edition,' an AI-powered personality quiz that roasts you based on your answers to unhinged questions. It uses HTML, CSS, JavaScript, Supabase, and the Claude API. She taught herself how to add AI to the project, like a chatbot, and pull back dynamic responses, without it being taught in class.",
  hardPart: null,                   // TODO: ask her. Not in the notes.
  advice: null,                     // TODO: ask her. Not in the notes.
  link: "https://paigebrown24.github.io/vibe-check-roast-edition/"
}
// Belongs under step 13 (Capstone: Polish Your Website) in journey-data.js.
// Do not publish until consent is confirmed and she approves the wording.
{
  id: "capstone-cancan-gift-wrap",
  title: "A gift wrapping business site with inventory features",
  stage: "final",
  built: "A fully deployed multi-page business website for Cancan's Corner Gift Wrapping, built with HTML, CSS, JavaScript, Supabase, and GitHub Pages. It includes inventory features, client sections, dropdown menus, improved password protection, and organized resources.",
  hardPart: "I had lots of ideas for how it should look, but I had to learn to organize everything so it worked for users. I felt overwhelmed connecting pages, improving navigation, and keeping it from feeling cluttered. I slowed down and fixed one thing at a time, asked questions, took feedback from classmates and instructors, and used spreadsheets and color coding to think through the structure.",
  advice: "Slow down and improve one thing at a time. Ask questions, accept feedback, and trust patience and small, steady progress.",
  link: "https://c34139087-cancan.github.io/gift-wrap-website/index.html"
}
// Belongs under step 13 (Capstone: Polish Your Website) in journey-data.js.
// Do not publish until consent is confirmed and she approves the wording.
{
  id: "capstone-clear-desk-solutions",
  title: "A virtual assistant business site with discovery call booking",
  stage: "final",
  built: "A fully deployed multi-page website for Clear Desk Solutions, a virtual assistance business, built with HTML, CSS, JavaScript, Supabase, and GitHub Pages. It has a contact form and a discovery-call appointment setup that her clients use, connected to a database so she can keep track of them.",
  hardPart: "The navigation on mobile, and the hamburger menu, gave me a run. I explained to Claude what was happening and what I wanted to happen, and it helped me fix my code, but it took a few tries. After what felt like 20 failed attempts, I finally got it.",
  advice: "Explain clearly what's happening and what you want to happen, and keep trying. It can take many attempts.",
  link: "https://paigebrown24.github.io/clear-desk-solutions/index.html"
}
