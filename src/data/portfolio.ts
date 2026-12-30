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
    tagline: "Curious by nature. Building useful things through code.",
    heroBio:
      "BS INFORMATION TECHNOLOGY STUDENT FOCUSED ON TURNING PRACTICAL IDEAS INTO WORKING SOFTWARE — FROM FULL-STACK WEB APPS AND GUARDRAILED AI WORKFLOWS TO ESP32 HARDWARE PROTOTYPES.",
    availability: "OPEN TO INTERNSHIPS, JUNIOR ROLES & FREELANCE",
    email: "keancaballero147@gmail.com",
    githubUrl: "https://github.com/KeanCaballero",
    linkedinUrl: "https://www.linkedin.com/in/kean-caballero-461548456/",
  },

  about: {
    greeting: "Hi, I'm Kean.",
    lead: "An aspiring full-stack developer who turns everyday friction into functional software.",
    paragraphs: [
      "My path into software started with simple curiosity — wanting to understand how applications actually work under the hood and how code can remove friction from everyday tasks.",
      "What began as academic projects quickly grew into building personal tools of my own. Along the way, I have explored full-stack web applications, guardrailed AI integrations, and embedded hardware programming with ESP32 devices.",
      "I treat AI coding tools as a structured force multiplier: researching architecture, planning workflows, inspecting unfamiliar codebases, and accelerating implementation — while reviewing every change, testing end-to-end flows manually, and steadily sharpening the fundamentals behind the code.",
      "I'm still growing — especially in independent implementation and deeper debugging — and I genuinely enjoy the cycle of learning, experimenting, and shipping software people can actually use.",
    ],
    approachTitle: "My Development Approach",
    approachSummary:
      "Understand the problem first, plan the behavior, build with intention, and verify every workflow.",
    approachSteps: [
      {
        step: "01",
        title: "Clarify Requirements",
        detail: "Map user roles, edge cases, and real-world constraints before touching code.",
      },
      {
        step: "02",
        title: "Research & Plan",
        detail: "Compare approaches, define data structures, and outline feature flows clearly.",
      },
      {
        step: "03",
        title: "AI-Assisted Build & Review",
        detail: "Use AI tools to speed up implementation while inspecting diffs and understanding how pieces connect.",
      },
      {
        step: "04",
        title: "Test & Refine",
        detail: "Walk through real user scenarios, catch integration bugs, and polish rough edges.",
      },
    ],
    improving: [
      "Core programming fundamentals & clean architecture",
      "Independent end-to-end feature implementation",
      "Systematic debugging & root-cause troubleshooting",
      "Relational database design & SQL fluency",
      "Reading and navigating unfamiliar codebases faster",
    ],
    beyondCoding:
      "Outside web apps, I'm drawn to game development and building side products with friends. There's nothing quite like taking a rough idea over conversation and gradually turning it into something people genuinely use.",
    careerGoals:
      "I'm working toward my first role as a full-stack web developer while staying open to broader software opportunities — gaining production experience, taking on freelance builds, growing my independence, and eventually launching products with friends.",
  },

  capabilities: [
    {
      index: "01",
      title: "Full-Stack Web Development",
      description:
        "Building responsive frontend interfaces connected to structured backend APIs, authentication, and relational databases.",
      tags: ["Frontend UI", "Backend APIs", "Databases", "Role-Based Access"],
    },
    {
      index: "02",
      title: "AI-Assisted Engineering & Integration",
      description:
        "Integrating LLMs with explicit behavioral guardrails into apps, and leveraging AI workflows for research, planning, and codebase analysis.",
      tags: ["Prompt Guardrails", "AI Chatbots", "Workflow Planning", "Code Review"],
    },
    {
      index: "03",
      title: "Practical Application Design",
      description:
        "Translating everyday problems — from paper internship logs to pickleball matchmaking — into focused, usable software.",
      tags: ["Product Planning", "User Flows", "Manual QA", "Iterative Polish"],
    },
    {
      index: "04",
      title: "Embedded & Hardware Prototyping",
      description:
        "Hands-on experimentation with ESP32 microcontrollers, firmware modification, display animations, and hardware-AI integration.",
      tags: ["ESP32", "Firmware", "Display UI", "Wiring & Debugging"],
    },
  ] satisfies Capability[],

  projects: [
    {
      index: "01",
      slug: "recoverease",
      title: "RecoverEase",
      subtitle: "Post-Treatment Care Assistant with Guardrailed AI Chat Support",
      category: "Full-Stack · Healthcare AI",
      projectType: "Academic Capstone · Team Project",
      status: "Live · Capstone Completed",
      year: "2026",
      image: "/images/projects/recoverease.png",
      liveUrl: "https://recoverease-web.vercel.app/",
      liveDomain: "recoverease-web.vercel.app",
      summary:
        "A post-treatment recovery platform supporting patients and healthcare staff with role-based workflows, structured care guidance, and a safety-restricted AI chat assistant.",
      problem:
        "Patients navigating post-treatment recovery often struggle to track guidance between clinic visits, while open-ended AI tools risk giving unsafe medical advice or self-diagnosis.",
      approach:
        "Designed separate role-based workflows for patients and healthcare personnel paired with an AI-assisted chat layer governed by strict behavioral instructions that block self-diagnosis and inappropriate clinical recommendations.",
      features: [
        "Role-based access control separating patient and healthcare personnel workflows.",
        "Structured post-treatment recovery schedules, medication tracking, and care guidance.",
        "AI-assisted chat support constrained by explicit medical-safety guardrails.",
        "End-to-end integration across frontend views, backend endpoints, and role permissions.",
      ],
      contributions: [
        "Contributed to application programming across frontend and backend layers.",
        "Participated directly in feature specification and user-workflow planning.",
        "Guided AI-assisted implementation while reviewing diffs and verifying behavior.",
        "Implemented role-based functionality and cross-module integration requirements.",
        "Helped author chatbot system instructions and strict safety restrictions.",
        "Investigated integration bugs and validated fixes across user roles.",
      ],
      stack: ["Full-Stack Web", "Role-Based Auth", "AI Chat Integration", "Prompt Guardrails"],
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
      subtitle: "Pickleball Community, Matchmaking & Tournament App",
      category: "Full-Stack · Consumer App",
      projectType: "Personal Project · Solo Build",
      status: "Live · Core Complete & In QA",
      year: "2026",
      image: "/images/projects/pickle.png",
      liveUrl: "https://pickle-hq.vercel.app/",
      liveDomain: "pickle-hq.vercel.app",
      summary:
        "A community match-management web app built from personal court experience — automating randomized pairings, tracking singles and doubles rankings, and running group tournaments.",
      problem:
        "Organizing casual pickleball sessions with friends quickly gets messy: rotating fair teammates, keeping score across singles and doubles, and tracking standings usually falls back to group chats or spreadsheets.",
      approach:
        "Planned the product solo from a player's perspective, prioritizing fast court-side match scoring, randomized teammate pairing, and competitive feedback loops like PickleRank ratings, stats, and achievements.",
      features: [
        "Randomized teammate pairing for fair, quick court rotations.",
        "Full singles and doubles match creation and live result logging.",
        "Live player rankings, match history, and individual performance statistics.",
        "Community groups, bracket/tournament organization, and unlockable achievements.",
      ],
      contributions: [
        "Led solo product planning, user-flow design, and feature scoping.",
        "Built and refined full-stack features via structured AI-assisted development.",
        "Conducted manual QA rounds with friends to polish edge cases ahead of live court testing.",
      ],
      stack: ["Full-Stack Web", "Matchmaking Logic", "Rankings & Stats", "Product QA"],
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
      subtitle: "ESP32 AI Emotional Wellness Hardware Companion",
      category: "Embedded · Hardware + AI",
      projectType: "Academic Team Project",
      status: "Prototype Demonstrated",
      year: "2025",
      summary:
        "A physical ESP32-based emotional wellness companion built for mood check-ins, supportive AI conversations, motivational prompts, and guided breathing exercises.",
      problem:
        "Wellness tools usually live behind phone screens full of distractions. Our team wanted a tactile, dedicated desktop companion capable of expressive feedback and calming interactions.",
      approach:
        "Wired and configured the ESP32 hardware stack, customized open-source firmware to replace basic static indicators with expressive custom screen animations, and integrated conversational AI support.",
      features: [
        "Physical ESP32 companion device supporting mood check-ins and guided breathing.",
        "Custom on-device OLED screen animations extending beyond the base circular animation.",
        "Conversational AI integration for supportive responses and motivational messages.",
        "Demonstrated working physical prototype ready for enclosure design handoff.",
      ],
      contributions: [
        "Connected, wired, and configured the physical ESP32 hardware and display.",
        "Set up and worked directly within the ESP32 firmware development environment.",
        "Modified open-source firmware to implement custom display animation behaviors.",
        "Integrated AI conversational capabilities with the embedded device workflow.",
        "Troubleshot wiring, display rendering, and hardware initialization issues before handoff.",
      ],
      stack: ["ESP32", "Embedded Firmware", "Custom OLED UI", "AI Integration"],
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
      subtitle: "Digital Internship Attendance & DTR Tracking App",
      category: "Productivity · Offline PWA",
      projectType: "Personal Project · Solo Build",
      status: "Live · Active Polish",
      year: "2026",
      image: "/images/projects/ojt-flow.png",
      liveUrl: "https://ojt-flow.vercel.app/",
      liveDomain: "ojt-flow.vercel.app",
      summary:
        "A practical web application replacing paper-based Daily Time Records (DTR) for interns with live shift timing, automatic hour calculations, remaining-day countdowns, and printable CSC Form 48 reports.",
      problem:
        "Many student interns still log on-the-job training hours on paper sheets and manually total hours every week — a slow, error-prone routine that's easy to digitize.",
      approach:
        "Built a focused, private-by-default PWA centered around one-tap time-in/time-out logging, automatic hour and PH holiday-aware remaining-day math, and clean print-ready DTR exports.",
      features: [
        "Live digital time-in and time-out shift timer with accomplishment journaling.",
        "Automatic total hours worked (486h / 500h / 600h presets) and remaining OJT day ETA.",
        "Clean, print-ready Philippine Daily Time Record (CSC Form 48 PDF & CSV) export.",
        "Private-by-default offline PWA currently undergoing bug fixes and final polish.",
      ],
      contributions: [
        "Conceived, scoped, and planned the full application workflow solo.",
        "Built the working web application using AI-assisted development and iterative testing.",
        "Actively refining print formatting, edge-case calculations, and UI polish.",
      ],
      stack: ["Web Application", "Offline PWA", "CSC Form 48 DTR", "Solo Build"],
      metrics: [
        { label: "Ownership", value: "Solo" },
        { label: "Status", value: "Live · Polishing" },
        { label: "Output", value: "Print-Ready DTR" },
      ],
    },
  ] satisfies Project[],

  closing: {
    headline: "Let's build something useful.",
    subtext:
      "Open to full-stack internships, junior developer roles, freelance projects, and collaborating with builders who care about shipping practical software.",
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
