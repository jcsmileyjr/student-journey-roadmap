// ============================================================
// STUDENT JOURNEY ROADMAP — DATA LAYER (v2: adds roles + phases; case studies added)
// 16 steps from first presentation to capstone.
// Mirrors the Shark Tank Showcase pattern: one array of objects,
// state variables, one render function.
// ============================================================

// STATE
// currentStepId  = PROGRESS state. Instructor sets it per cohort. Never changes on click.
// expandedStepId = NAVIGATION state. Which card is open. Starts on the current step
//                  so the page opens on "you are here". null means all cards closed.
let currentStepId = 11;
let expandedStepId = currentStepId;

// NAVIGATION state for case studies (both start closed; reset them whenever the
// step card collapses or a different card opens).
//   caseStudiesOpenStepId = id of the step whose "Students who did this step" row is open, or null
//   expandedCaseStudyId   = id of the one case study item that is open, or null
let caseStudiesOpenStepId = null;
let expandedCaseStudyId = null;

// DATA: STEPS
// Field guide:
//   id           number   position in the journey (1-16)
//   title        string   short card heading
//   phase        string   must match a phase id in journeyPhases below
//   optional     boolean  true = optional track (no one is "behind" for skipping it)
//   artifact     string   the tangible thing the student ends up with
//   whyItMatters string   one line, student-facing, plain language
//   skills       array    skills practiced at this step
//   roles        array    OPTIONAL. Roles that use this skill. Only on cards where the
//                         link is honest. Empty array = render nothing (no empty label).
//   subSteps     array    smaller milestones inside a big step (empty if none)
//   caseStudies  array    Past student work shown under "Students who did this step".
//                         Empty array = render nothing (no row, no empty label).
//                         Each item:
//                           id           string   unique id
//                           displayName  string   as the student approved, or "A past student"
//                           stage        string   "early" | "mid" | "final" (shown as a quiet tag)
//                           built        string   what they made, plain language
//                           hardPart     string|null  leads when open; null = skip the section
//                           advice       string|null  null = skip the section
//                           link         string   finished project only, never the code
//                           approved     boolean  CONSENT GATE. Render an item only when this is
//                                                 true. Set true only after the student has agreed
//                                                 to be featured and approved the wording.
//                         The consent record itself is kept outside this file (instructor-only).
const journeySteps = [
  {
    id: 1,
    title: "Google Slides Presentation",
    phase: "present",
    optional: false,
    artifact: "A short slide deck introducing yourself and your goals",
    whyItMatters: "Your first finished piece of work, and proof you can show up and share it.",
    skills: ["Presenting", "Organizing ideas", "Slide design basics"],
    roles: [],
    subSteps: [],
    caseStudies: [
      {
        // Cohort 6, Week 2. Not yet approved. hardPart and advice are not in the notes: ask him.
        id: "slides-cohort6-octopus",
        displayName: "A past student",   // change to "Raymond M." only if he approves his name
        stage: "early",
        built: "Turned a simple slide deck about octopuses into a mini-documentary, with water-themed audio, polished narration, and AI-assisted research. He also spent time teaching fellow students.",
        hardPart: null,                   // TODO: "What was the hardest part?"
        advice: null,                     // TODO: "What would you tell a student making their first presentation?"
        link: "https://docs.google.com/videos/d/1TcxXS0WE_pwkM0o5F8KbCM1KLZqFpPmnjUYvFI7VsDw/play",  // check the sharing setting
        approved: false
      }
    ]
  },
  {
    id: 2,
    title: "Shark Tank Hustle Pitch",
    phase: "present",
    optional: false,
    artifact: "A pitch of your side hustle idea to the class",
    whyItMatters: "This idea becomes the thread that runs through your website and capstone.",
    skills: ["Pitching", "Problem and customer thinking", "Public speaking"],
    roles: ["Entrepreneur"],
    subSteps: [],
    caseStudies: []
  },
  {
    id: 3,
    title: "Claude in Action Certification",
    phase: "credential",
    optional: true,
    artifact: "An Anthropic course completion certificate",
    whyItMatters: "A credential you can list on your resume and LinkedIn.",
    skills: ["Working with AI assistants", "Prompting"],
    roles: [],
    subSteps: [],
    caseStudies: []
  },
  {
    id: 4,
    title: "Claude Code Certification",
    phase: "credential",
    optional: true,
    artifact: "An Anthropic course completion certificate",
    whyItMatters: "Shows you can use AI as a coding partner, not just a search box.",
    skills: ["AI-assisted coding", "Reading generated code"],
    roles: [],
    subSteps: [],
    caseStudies: []
  },
  {
    id: 5,
    title: "AI Fluency Certification",
    phase: "credential",
    optional: true,
    artifact: "An Anthropic course completion certificate",
    whyItMatters: "Builds the judgment for when to trust AI output and when to check it.",
    skills: ["AI literacy", "Critical evaluation"],
    roles: [],
    subSteps: [],
    caseStudies: []
  },
  {
    id: 6,
    title: "AI Logo and Image Generation",
    phase: "brand",
    optional: false,
    artifact: "A set of logo and image concepts for your hustle idea, made with AI image tools",
    whyItMatters: "Your hustle idea from step 2 gets a look, and you learn to direct AI tools toward what you want.",
    skills: ["AI image generation", "Writing image prompts", "Comparing and choosing options"],
    roles: ["Content Creator"],
    subSteps: [],
    caseStudies: []
  },
  {
    id: 7,
    title: "Brand Refinement in Canva",
    phase: "brand",
    optional: false,
    artifact: "A refined logo and a brand color palette for your hustle idea",
    whyItMatters: "Consistent colors and a clean logo make your hustle look like a real business on every page you build next.",
    skills: ["Canva basics", "Logo refinement", "Choosing brand colors"],
    roles: ["Content Creator"],
    subSteps: [],
    caseStudies: []
  },
  {
    id: 8,
    title: "Digital Business Card",
    phase: "build",
    optional: false,
    artifact: "Your first digital product, live on the web",
    whyItMatters: "Something real with your name on it that anyone can open from a link.",
    skills: ["HTML", "CSS", "Publishing a site"],
    roles: [],
    subSteps: [],
    caseStudies: []
  },
  {
    id: 9,
    title: "Single-Page Hustle Website",
    phase: "build",
    optional: false,
    artifact: "A one-page website for your side hustle idea",
    whyItMatters: "Your pitch from step 2 becomes something customers could actually visit.",
    skills: ["Page layout", "Responsive CSS", "Writing for the web"],
    roles: ["Content Creator", "Freelance Site Builder"],
    subSteps: [],
    caseStudies: []
  },
  {
    id: 10,
    title: "Multi-Page Website with a Form",
    phase: "build",
    optional: false,
    artifact: "Your site expanded with About and Contact pages, including a form with validation",
    whyItMatters: "Real sites have more than one page, and real forms check what people type.",
    skills: ["Multi-page navigation", "Form handling", "Input validation", "JavaScript events"],
    roles: ["Digital Marketing Assistant", "QA Tester (entry-level)"],
    subSteps: [],
    caseStudies: []
  },
  {
    id: 11,
    title: "AI Hackathon Project",
    phase: "build",
    optional: true,
    artifact: "A project built in a time-boxed hackathon",
    whyItMatters: "Practice building fast under a deadline, and showing the result.",
    skills: ["Rapid prototyping", "Collaboration", "Demoing your work"],
    roles: ["Project Assistant / Coordinator"],
    subSteps: [],
    caseStudies: [
      {
        // Not yet approved. hardPart and advice are not in the notes: ask her.
        // The app's name and link point to her even with an anonymous display name.
        id: "hackathon-cancan-calm-corner",
        displayName: "A past student",   // change to "Candida C." only if she approves her name
        stage: "mid",                     // based on step 11's place in the course; adjust if needed
        built: "Built a mental-wellness app during the AI hackathon with 12 anxiety-soothing mini-apps, from guided breathing to a 'Brain Gym' that turns anxious thoughts into kinder ones. She made it installable on a phone as a PWA, and her nieces and nephews are already using it.",
        hardPart: null,                   // TODO: "What was the hardest part?"
        advice: null,                     // TODO: "What would you tell a student building their first app?"
        link: "https://c34139087-cancan.github.io/Cancan-s-Calm-Corner/",
        approved: false
      },
      {
        // Not yet approved. Try the quiz first: the roasts are generated live and unpredictable.
        // hardPart and advice are not in the notes: ask her.
        id: "hackathon-vibe-check-roast",
        displayName: "A past student",   // your notes don't name her
        stage: "mid",                     // based on step 11's place in the course; adjust if needed
        built: "Built 'Vibe Check: The Roast Edition,' an AI-powered personality quiz that roasts you based on your answers to unhinged questions. It uses HTML, CSS, JavaScript, Supabase, and the Claude API. She taught herself how to add AI to the project, like a chatbot, and pull back dynamic responses, without it being taught in class.",
        hardPart: null,                   // TODO: "What was the hardest part of connecting the AI?"
        advice: null,                     // TODO: "What would you tell a student who wants to add AI to their project?"
        link: "https://paigebrown24.github.io/vibe-check-roast-edition/",
        approved: false
      }
    ]
  },
  {
    id: 12,
    title: "Site Features Powered by Supabase",
    phase: "build",
    optional: false,
    artifact: "Your website with 2-3 features that read and write data in Supabase",
    whyItMatters: "This is the step that turns a static site into a real app, and it is the hardest part of the course.",
    skills: ["Databases", "Reading and writing data", "Async JavaScript", "Debugging"],
    roles: ["Junior Web Developer", "QA Tester (entry-level)"],
    // Smaller milestones so students get frequent wins during the steepest climb.
    subSteps: [
      {
        id: "12a",
        title: "Connect to Supabase and read one row",
        note: "Suggested warm-up so the first win comes quickly."
      },
      {
        id: "12b",
        title: "Data-focused feature",
        note: "Display data from Supabase on your site."
      },
      {
        id: "12c",
        title: "Interactive feature",
        note: "Let visitors do something that changes the data."
      }
    ],
    caseStudies: []
  },
  {
    id: 13,
    title: "Resume",
    phase: "career",
    optional: false,
    artifact: "A finished resume that includes your projects and certifications",
    whyItMatters: "The document employers actually ask for, now with real projects to list.",
    skills: ["Resume writing", "Describing your work"],
    roles: [],
    subSteps: [],
    caseStudies: []
  },
  {
    id: 14,
    title: "LinkedIn Profile",
    phase: "career",
    optional: false,
    artifact: "A complete LinkedIn profile",
    whyItMatters: "Where recruiters and hiring managers will look you up.",
    skills: ["Professional branding", "Networking basics"],
    roles: [],
    subSteps: [],
    caseStudies: []
  },
  {
    id: 15,
    title: "Capstone: Polish Your Website",
    phase: "finish",
    optional: false,
    artifact: "Your expanded site, polished and ready to show",
    whyItMatters: "Your best work in one place, the thing you point to in interviews.",
    skills: ["Refining", "Testing", "Presenting your work"],
    roles: ["Junior Web Developer", "Project Assistant / Coordinator"],
    subSteps: [],
    caseStudies: [
      {
        // Not yet approved. The site title shows her full name, so confirm how she wants to appear
        // (this and her hackathon app should use the same name and one consent conversation).
        // The hardPart is her own words, trimmed. The advice is drawn from her story, not a direct
        // quote: ask her to approve or reword it. Link not opened by me: check it loads.
        id: "capstone-cancan-gift-wrap",
        displayName: "A past student",   // change to "Candida C." only if she approves
        stage: "final",
        built: "A fully deployed multi-page business website for Cancan's Corner Gift Wrapping, built with HTML, CSS, JavaScript, Supabase, and GitHub Pages. It includes inventory features, client sections, dropdown menus, improved password protection, and organized resources.",
        hardPart: "I had lots of ideas for how it should look, but I had to learn to organize everything so it worked for users. I felt overwhelmed connecting pages, improving navigation, and keeping it from feeling cluttered. I slowed down and fixed one thing at a time, asked questions, took feedback from classmates and instructors, and used spreadsheets and color coding to think through the structure.",
        advice: "Slow down and improve one thing at a time. Ask questions, accept feedback, and trust patience and small, steady progress.",
        link: "https://c34139087-cancan.github.io/gift-wrap-website/index.html",
        approved: false
      },
      {
        // Not yet approved. The address contains what looks like her name, and it matches the hackathon
        // quiz's username: confirm whether it's the same student. The hardPart is her own words, trimmed.
        // The advice is drawn from her story: ask her to approve or reword it. Link not opened by me.
        id: "capstone-clear-desk-solutions",
        displayName: "A past student",   // your notes don't name her
        stage: "final",
        built: "A fully deployed multi-page website for Clear Desk Solutions, a virtual assistance business, built with HTML, CSS, JavaScript, Supabase, and GitHub Pages. It has a contact form and a discovery-call appointment setup that her clients use, connected to a database so she can keep track of them.",
        hardPart: "The navigation on mobile, and the hamburger menu, gave me a run. I explained to Claude what was happening and what I wanted to happen, and it helped me fix my code, but it took a few tries. After what felt like 20 failed attempts, I finally got it.",
        advice: "Explain clearly what's happening and what you want to happen, and keep trying. It can take many attempts.",
        link: "https://paigebrown24.github.io/clear-desk-solutions/index.html",
        approved: false
      }
    ]
  },
  {
    id: 16,
    title: "Google AI Essentials Certification",
    phase: "finish",
    optional: false,
    artifact: "A Google certificate",
    whyItMatters: "A recognized credential to close out the course.",
    skills: ["AI fundamentals"],
    roles: [],
    subSteps: [],
    caseStudies: []
  }
];

// DATA: PHASES
// One entry per phase. Renders as a small "Where this leads" block under the
// last step of each phase (not on every card).
//   id         string   matches `phase` on journeySteps
//   name       string   display name
//   stepIds    array    [first, last] step ids in this phase
//   roles      array    entry-level roles this phase builds toward
//   paths      array    self-employment paths (shown with a separate "Paths" label)
//   leadsTo    string   one or two plain sentences, student-facing
const journeyPhases = [
  {
    id: "present",
    name: "Present",
    stepIds: [1, 2],
    roles: ["Communication Assistant"],
    paths: ["Entrepreneur"],
    leadsTo: "Presenting clearly is the base of communication roles, and your pitch is the first step on an entrepreneur path."
  },
  {
    id: "credential",
    name: "Credential",
    stepIds: [3, 5],
    roles: ["Small Business Tech Consultant"],
    paths: [],
    leadsTo: "AI credentials give you something to point to when you help small businesses get started with AI tools."
  },
  {
    id: "brand",
    name: "Brand",
    stepIds: [6, 7],
    roles: ["Content Creator"],
    paths: ["Entrepreneur"],
    leadsTo: "A logo and brand colors are the visual identity behind a side hustle, and the base for content and marketing work."
  },
  {
    id: "build",
    name: "Build",
    stepIds: [8, 12],
    roles: ["Digital Marketing Assistant", "Content Creator", "Freelance Site Builder", "QA Tester (entry-level)"],
    paths: [],
    leadsTo: "Your sites and features are the proof for roles that create, run, and test websites."
  },
  {
    id: "career",
    name: "Career",
    stepIds: [13, 14],
    roles: [],
    paths: ["Freelancer"],
    leadsTo: "Your resume and LinkedIn profile are how employers or freelance clients find you and see what you can do."
  },
  {
    id: "finish",
    name: "Finish",
    stepIds: [15, 16],
    roles: ["Junior Web Developer", "Project Assistant / Coordinator", "Administrative Professional"],
    paths: [],
    leadsTo: "A finished capstone and a closing credential show you can plan, build, and deliver a project from start to finish."
  }
];

// One-line honesty note, rendered once near the first "Where this leads" block
// (or in the page footer). Do not remove it or reword it into a promise.
const rolesNote = "These are starting points, not guarantees. Entry-level roles and requirements vary by employer.";

// ------------------------------------------------------------
// HOW THE RENDER FUNCTION WILL USE THIS (for the build step)
//   step.id <  currentStepId  -> "completed" style
//   step.id === currentStepId -> "you are here" style
//   step.id >  currentStepId  -> "coming up" style
//   step.optional             -> show an "Optional" tag
//   step.roles.length > 0     -> inside the expanded card, show "Roles that use this skill"
//                                (omit the label entirely when the array is empty)
//   step.subSteps.length > 0  -> show sub-milestones under the card
//   step.caseStudies          -> keep only items where approved === true. If any remain, show a
//                                collapsed "Students who did this step (N)" row in the expanded card
//                                (N = the approved count). If none remain, show nothing.
//   phase block               -> after the last step of each phase, show journeyPhases[i]:
//                                "Where this leads", leadsTo text, roles, and "Paths" if any
// ------------------------------------------------------------