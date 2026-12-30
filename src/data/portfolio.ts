export interface Project {
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  projectType: string;
  status: string;
  year: string;
  summary: string;
  problem: string;
  approach: string;
  features: string[];
  contributions: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  image?: string;
  liveUrl?: string;
  liveDomain?: string;
  repoUrl?: string;
}

export interface Capability {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export const portfolio = {
  identity: {
    firstName: "KEAN",
    lastName: "CABALLERO",
    fullName: "Kean Caballero",
    roleTop: "ASPIRING FULL-STACK",
    roleBottom: "DEVELOPER",
    portfolioLabel: "PORTFOLIO",
    year: "2026",
    degree: "BS Information Technology Student",
    tagline: "I build web apps and small hardware projects that fix everyday annoyances.",
    heroLeadStart: "I build practical web apps, careful AI tools, and",
    heroLeadAccent: "working hardware",
    heroLeadEnd: "from scratch.",
    heroSub:
      "BS Information Technology student. I like taking messy real-life routines, like paper internship logs or chaotic pickleball courts, and turning them into software people actually open.",
    availability: "OPEN TO INTERNSHIPS, JUNIOR ROLES & FREELANCE",
    email: "keancaballero147@gmail.com",
    githubUrl: "https://github.com/KeanCaballero",
    linkedinUrl: "https://www.linkedin.com/in/kean-caballero-461548456/",
  },

  craftMarquee: [
    "Full-Stack Web Apps",
    "Role-Based Auth",
    "Safe AI Chat",
    "ESP32 Firmware",
    "Custom OLED UI",
    "Offline PWAs",
    "Matchmaking Logic",
    "Print-Ready DTR Exports",
    "Manual QA Testing",
  ],

  about: {
    greeting: "Hi, I'm Kean.",
    lead: "BS IT student building full-stack web apps and the occasional ESP32 gadget.",
    paragraphs: [
      "I got into coding mostly because I wanted to know how the apps I used every day actually worked. Once I built a few school projects, I started making small tools for my own problems too.",
      "Most of my work sits in full-stack web development, with a few side detours into AI chat features that need strict safety limits and embedded firmware on ESP32 boards.",
      "I use AI coding tools to move faster when researching an unfamiliar codebase or sketching out a plan, then I read the diffs line by line and test every flow myself to make sure it holds up.",
      "I'm still building up my speed with independent implementation and deeper debugging. What keeps me at it is shipping something real and watching friends or teammates actually use it.",
    ],
    approachTitle: "How I work",
    approachSummary:
      "Figure out what's broken first, map the screens and data, build in small pieces, and click through every edge case myself.",
    approachSteps: [
      {
        step: "01",
        title: "Sort out the problem",
        detail: "Write down who uses the app, what they need to do, and where things usually go wrong before opening an editor.",
      },
      {
        step: "02",
        title: "Map the data and flows",
        detail: "Sketch the database tables, roles, and screens so features fit together instead of getting patched on later.",
      },
      {
        step: "03",
        title: "Build and check every diff",
        detail: "Use AI tools to speed up boilerplate and research, while reading the actual code and tracing how each part connects.",
      },
      {
        step: "04",
        title: "Test it like a real user",
        detail: "Run through the app on desktop and phone, hunt down broken states, and fix the rough spots before calling it done.",
      },
    ],
    improving: [
      "Core programming fundamentals and cleaner code structure",
      "Building complete features solo without leaning on references",
      "Debugging tricky issues down to the root cause",
      "Relational database modeling and SQL",
      "Reading unfamiliar codebases faster",
    ],
    beyondCoding:
      "Outside web apps, I'm interested in game development and building small side projects with friends. Taking a half-baked idea from a late-night chat and turning it into something playable or useful is my favorite part of this.",
    careerGoals:
      "Right now I'm looking for an internship or junior full-stack role where I can learn from a real engineering team, pick up freelance work along the way, and eventually ship products of my own with friends.",
  },

  capabilities: [
    {
      index: "01",
      title: "Full-Stack Web Apps",
      description:
        "Frontend interfaces wired to backend APIs, user accounts, role permissions, and relational databases.",
      tags: ["Frontend UI", "Backend APIs", "Databases", "Role-Based Access"],
    },
    {
      index: "02",
      title: "AI Chat with Clear Limits",
      description:
        "Adding LLM chat where it actually helps, with strict system rules so the model stays in its lane instead of making risky guesses.",
      tags: ["Prompt Guardrails", "AI Chatbots", "Workflow Planning", "Code Review"],
    },
    {
      index: "03",
      title: "Everyday Utility Software",
      description:
        "Turning annoying manual routines, like paper internship DTR sheets or disorganized pickleball rotations, into focused web tools.",
      tags: ["User Flows", "Product Scoping", "Manual QA", "Offline PWA"],
    },
    {
      index: "04",
      title: "ESP32 & Hardware Tinkering",
      description:
        "Wiring up ESP32 boards and OLED screens, modifying open-source firmware, and connecting small devices to conversational AI.",
      tags: ["ESP32", "Firmware", "OLED Display UI", "Hardware Debugging"],
    },
  ] satisfies Capability[],

  projects: [
    {
      index: "01",
      slug: "recoverease",
      title: "RecoverEase",
      subtitle: "Post-treatment care assistant with safety-limited AI chat",
      category: "Full-Stack · Healthcare AI",
      projectType: "Academic Capstone · Team Project",
      status: "Live · Capstone Completed",
      year: "2026",
      image: "/images/projects/recoverease.png",
      liveUrl: "https://recoverease-web.vercel.app/",
      liveDomain: "recoverease-web.vercel.app",
      summary:
        "A recovery tracker for patients and clinic staff with separate role views, structured care schedules, and an AI chat that refuses to diagnose or prescribe.",
      problem:
        "Patients often forget post-treatment instructions between clinic visits, and general-purpose AI chatbots will happily give unsafe medical advice if you don't lock them down.",
      approach:
        "We split the app into separate patient and healthcare staff workflows and wrote strict system instructions for the chat layer so it sticks to care guidance and refuses self-diagnosis.",
      features: [
        "Separate role-based views and permissions for patients and healthcare staff.",
        "Post-treatment recovery schedules, medication tracking, and care reminders.",
        "AI chat locked down with explicit medical-safety rules against self-diagnosis.",
        "Connected frontend views, backend endpoints, and role checks across modules.",
      ],
      contributions: [
        "Wrote frontend and backend code across the core application flows.",
        "Helped plan the feature specs and user workflows with the team.",
        "Reviewed AI-assisted code diffs and verified how each piece behaved end to end.",
        "Built role-based access behavior and tied modules together.",
        "Helped write the chatbot system rules and medical safety restrictions.",
        "Tracked down integration bugs across both patient and staff accounts.",
      ],
      stack: ["Full-Stack Web", "Role-Based Auth", "AI Chat", "Safety Guardrails"],
      metrics: [
        { label: "Scope", value: "Capstone" },
        { label: "Format", value: "Team Build" },
        { label: "Focus", value: "Safety + RBAC" },
      ],
    },
    {
      index: "02",
      slug: "pickle",
      title: "Pickle",
      subtitle: "Pickleball matchmaking, rankings, and tournament tracker",
      category: "Full-Stack · Consumer App",
      projectType: "Personal Project · Solo Build",
      status: "Live · Core Complete & In QA",
      year: "2026",
      image: "/images/projects/pickle.png",
      liveUrl: "https://pickle-hq.vercel.app/",
      liveDomain: "pickle-hq.vercel.app",
      summary:
        "A web app built from my own court sessions. It randomizes fair teammates, logs singles and doubles scores, tracks player rankings, and runs group brackets.",
      problem:
        "Running casual pickleball games with friends gets messy fast. Rotating fair partners, keeping score across singles and doubles, and tracking who is ahead usually ends up buried in a group chat.",
      approach:
        "I designed it around what you actually need court-side: quick match entry, randomized partner rotation, and friendly competition through PickleRank ratings, stats, and achievements.",
      features: [
        "Randomized teammate pairing so court rotations stay fair.",
        "Singles and doubles match creation with quick score logging.",
        "Live player rankings, match history, and individual stats.",
        "Group pages, tournament brackets, and unlockable achievements.",
      ],
      contributions: [
        "Scoped the product, screens, and matchmaking rules solo.",
        "Built the full-stack app using structured AI-assisted workflows and manual review.",
        "Tested live edge cases with friends ahead of real court sessions.",
      ],
      stack: ["Full-Stack Web", "Matchmaking Logic", "Rankings & Stats", "Manual QA"],
      metrics: [
        { label: "Ownership", value: "Solo" },
        { label: "Status", value: "Live · In QA" },
        { label: "Modes", value: "Singles + Doubles" },
      ],
    },
    {
      index: "03",
      slug: "mindbuddy",
      title: "MindBuddy",
      subtitle: "ESP32 desk companion for mood check-ins and breathing",
      category: "Embedded · Hardware + AI",
      projectType: "Academic Team Project",
      status: "Prototype Demonstrated",
      year: "2025",
      summary:
        "A physical ESP32 desk buddy with custom OLED facial animations for mood check-ins, guided breathing, and short supportive AI conversations.",
      problem:
        "Most wellness apps sit on the same phone screen that's already pulling your attention away. My team wanted a small physical desk companion that felt calmer to interact with.",
      approach:
        "I wired the ESP32 and OLED display, set up the firmware toolchain, replaced the stock circular animation with custom expressive faces, and connected it to conversational AI.",
      features: [
        "Physical ESP32 desk device for mood check-ins and 4-4-4 breathing sessions.",
        "Custom 128x64 OLED face and breathing animations written on top of open-source firmware.",
        "Conversational AI responses and short motivational prompts.",
        "Working hardware prototype demonstrated live before enclosure handoff.",
      ],
      contributions: [
        "Wired and configured the ESP32 board and OLED display.",
        "Set up the firmware development environment for the team.",
        "Modified open-source firmware to add custom OLED screen animations.",
        "Connected the conversational AI backend to the device flow.",
        "Debugged wiring, screen rendering, and boot issues before the live demo.",
      ],
      stack: ["ESP32", "Embedded Firmware", "OLED 128x64 UI", "AI Integration"],
      metrics: [
        { label: "Platform", value: "ESP32" },
        { label: "Milestone", value: "Live Demo" },
        { label: "Role", value: "Hardware & Firmware" },
      ],
    },
    {
      index: "04",
      slug: "ojt-flow",
      title: "OJT Flow",
      subtitle: "Digital internship attendance and CSC Form 48 DTR tracker",
      category: "Productivity · Offline PWA",
      projectType: "Personal Project · Solo Build",
      status: "Live · Active Polish",
      year: "2026",
      image: "/images/projects/ojt-flow.png",
      liveUrl: "https://ojt-flow.vercel.app/",
      liveDomain: "ojt-flow.vercel.app",
      summary:
        "An offline-ready web app that replaces paper Daily Time Record sheets for interns, with one-tap shift timing, automatic hour math, and print-ready CSC Form 48 exports.",
      problem:
        "A lot of student interns still write their daily hours on paper sheets and add everything up by hand every week. One small math mistake means redoing the whole form.",
      approach:
        "I built a private, offline-first PWA focused on fast time-in and time-out logging, automatic hour presets (486h / 500h / 600h) with Philippine holiday-aware countdowns, and clean printable exports.",
      features: [
        "Live time-in and time-out shift timer with daily accomplishment notes.",
        "Automatic total hours (486h, 500h, or 600h targets) and remaining-day estimate.",
        "Print-ready Philippine Daily Time Record (CSC Form 48 PDF and CSV) export.",
        "Offline-first PWA that keeps data local, currently getting final bug fixes.",
      ],
      contributions: [
        "Planned and designed the full workflow solo from student internship needs.",
        "Built the web app with AI-assisted coding and hands-on testing.",
        "Refining print layout formatting, edge-case hour math, and mobile polish.",
      ],
      stack: ["Web App", "Offline PWA", "CSC Form 48 DTR", "Solo Build"],
      metrics: [
        { label: "Ownership", value: "Solo" },
        { label: "Status", value: "Live · Polishing" },
        { label: "Output", value: "Print-Ready DTR" },
      ],
    },
  ] satisfies Project[],

  closing: {
    headlineStart: "Let's build something",
    headlineAccent: "actually useful.",
    subtext:
      "I'm open to full-stack internships, junior developer roles, freelance builds, or teaming up on a practical side project. Send a note and I'll reply directly.",
  },
} as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return portfolio.projects.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): Project {
  const idx = portfolio.projects.findIndex((p) => p.slug === currentSlug);
  const nextIdx = idx === -1 ? 0 : (idx + 1) % portfolio.projects.length;
  return portfolio.projects[nextIdx];
}
