// ─────────────────────────────────────────────────────────────
// Profile data for ritikrana.in — edit this file to update info
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Ritik Rana",
  title: "Senior Software Engineer",
  website: "https://ritikrana.in",
  about: `I am a Software Engineer who loves building products from zero to one — taking ideas from a blank canvas to something people genuinely enjoy using. I'm passionate about solving real-world problems, moving quickly, iterating based on feedback, and crafting products that balance great user experience with scalable engineering.

I thrive in fast-moving environments where ownership, experimentation, and continuous learning drive meaningful impact. Currently building Tribit — a native desktop git worktree manager with an embedded AI terminal.`,
  contact: {
    email: "ritikrana4@gmail.com",
    linkedin: "https://www.linkedin.com/in/ritikrana/",
    github: "https://github.com/ritikrana4",
    instagram: "https://www.instagram.com/ritik.r9/",
  },
};

export const experience = [
  {
    company: "Axtria",
    role: "Senior Software Engineer",
    period: "Apr 2024 — Present",
    location: "Noida, India (Onsite)",
    current: true,
    highlights: [
      "Architected an enterprise agent chat experience adopted across 5+ product teams — React UI with streaming, RAG-grounded LLM responses over WebSockets, tool-call visualization, and conversation state management.",
      "Built an AI Text-to-SQL editor library end-to-end — React editor UI backed by LLM SQL generation grounded via retrieval (RAG) over database schemas and KPI metadata — cutting KPI setup time from hours to minutes for analysts.",
      "Introduced AI-assisted development workflows — internal skill templates, spec kits, and a centralized marketplace of reusable skills — cutting feature turnaround time by ~30%.",
      "Modularized UI components into 10+ standalone npm packages published to Nexus, enabling independent versioning and reuse across product teams.",
      "Strengthened the CI/CD pipeline with automated test suites and SonarQube quality gates, reducing post-release defects by ~25%.",
    ],
  },
  {
    company: "Axtria",
    role: "Software Engineer",
    period: "Jul 2022 — Apr 2024",
    location: "Bengaluru, India (Onsite)",
    current: false,
    highlights: [
      "Core contributor to the company-wide design system of reusable React components (Storybook), adopted by core products including CustomerIQ and MarketingIQ.",
      "Built UIs for the AI-ML models library and data-source connector plugins powering core analytics products (CustomerIQ, MarketingIQ).",
      "Cut initial page load time by ~40% through lazy loading, code splitting, and caching strategies.",
      "Designed and built a WebSocket-based real-time notification engine end-to-end (server and client), supporting 1,000+ concurrent users.",
      "Built analytics dashboards with React.js and Highcharts used daily by enterprise pharma clients.",
      "Led team workshops on Jest and React Testing Library, raising test coverage from ~50% to 80%.",
    ],
  },
  {
    company: "Axtria",
    role: "Software Engineering Intern",
    period: "Jan 2022 — Jul 2022",
    location: "Bengaluru, India (Onsite)",
    current: false,
    highlights: [
      "Developed an interactive data-visualization dashboard library using Highcharts; converted to full-time SWE role.",
      "Implemented responsive layouts across device viewports, improving mobile UX for client-facing products.",
    ],
  },
];

export const projects = [
  {
    name: "Tribit",
    year: "2026",
    url: "https://ritikrana.in/projects/tribit/",
    description:
      "A native desktop app for visual git worktree management with an embedded AI terminal. Drag-and-drop canvas, multi-repo sidebar, VS Code-style diff viewer, and agent integration with Claude and GitHub Copilot.",
  },
];

export const skills = [
  "React.js",
  "TypeScript / JavaScript",
  "Node.js",
  "WebSockets / real-time systems",
  "LLM integration (RAG, streaming, tool calling)",
  "Design systems & Storybook",
  "Highcharts / data visualization",
  "Jest & React Testing Library",
  "CI/CD, SonarQube",
  "npm package architecture",
];
