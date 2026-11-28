# Journey Roadmap Addition: Student Case Studies

_Status: planned, not started. Deferred from v1 of the roadmap page. Build after the first version is live and at least a few students have agreed to be featured._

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
- Inside an expanded card, show a "Past student work" section only when the array has items. Never show an empty label, the same rule as the roles section.
- Each item shows the short fields from the template below, plus a link to the finished project (not the code).
- When built, update the Journey build prompt: replace the `exampleWork` rule with the `caseStudies` rule, and add acceptance checks for it.

Suggested data shape:

```js
caseStudies: [
  {
    id: "hackathon-2026-a",
    displayName: "Marcus T.",          // as the student approved, or "A past student"
    stage: "final",                    // "early" | "mid" | "final"
    built: "A short plain-language description of what they made.",
    hardPart: "What got them stuck, and how they got past it.",
    advice: "What they would tell a student at this step.",
    link: "https://example.com/project"  // finished project only, not code
  }
]
```

## Rules
- **Consent first.** No work, name, photo, or story appears without a clear yes from that student. Keep the consent record outside the page (instructor-only), and honor a request to remove an example right away.
- **Name control.** Use whatever the student approves: first name and initial, a first name only, or "A past student."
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
- Which steps get examples first (8, 9, 10, 13)?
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
Name to display: ____ (as the student approved, or "A past student")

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
Name to display: A past student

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
