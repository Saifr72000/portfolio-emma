const projects = [
  {
    id: 1,
    slug: "jobpulse",
    title: "JobPulse",
    tagline: "A unified platform for managing recruitment campaigns across all major social channels.",
    role: "Lead Designer",
    year: "2024",
    context: "Bachelor Thesis",
    overview: [
      "Recruitment today is fragmented. Companies run campaigns on LinkedIn, Facebook, Instagram, Snapchat, Google, X, and TikTok, each with its own dashboard, metrics, and workflow. The result is manual overhead, inconsistent reporting, and missed insights.",
      "JobPulse is a unified web platform where companies can order recruitment campaigns, track performance in real time, and get a consolidated view of candidates and results, all from a single interface. Developed as my bachelor thesis in collaboration with an external client.",
      "As lead designer, I was responsible for the entire design process: from initial user research through to a complete design system and high-fidelity UI delivered to two developers for implementation.",
    ],
    process: [
      {
        phase: "Discovery & Research",
        description:
          "Conducted in-depth interviews with HR professionals and recruiters to map fragmented workflows. Identified key pain points: context-switching between platforms, manual aggregation of analytics, and lack of a unified candidate view.",
      },
      {
        phase: "Synthesis",
        description:
          "Ran affinity diagramming sessions to cluster interview findings. Built data-driven personas representing the two primary user types: in-house recruiters managing ongoing pipelines and campaign managers running time-boxed efforts.",
      },
      {
        phase: "Ideation",
        description:
          "Explored design directions through moodboards to align on visual tone. Ran brainstorming and sketchstorming sessions to generate UI concepts quickly, prioritising clarity and information density without clutter.",
      },
      {
        phase: "Design System",
        description:
          "Built a component library from the ground up, covering typography scale, colour tokens, button states, form elements, data visualisation components, and table patterns, to ensure consistency across a complex, data-heavy product.",
      },
      {
        phase: "UI Design",
        description:
          "Designed the customer-facing dashboard covering campaign ordering, real-time analytics with cross-platform breakdowns, and a consolidated candidate overview. Every screen was designed with progressive disclosure in mind.",
      },
      {
        phase: "Handoff",
        description:
          "Worked in close collaboration with two developers throughout the build phase. Delivered annotated Figma specs, component documentation, and was available for continuous design QA during implementation.",
      },
    ],
    responsibilities: [
      "Led all design work end-to-end, from research to final handoff",
      "Planned and conducted user interviews with recruiters and HR professionals",
      "Facilitated affinity diagramming and persona creation",
      "Built a full component library and design system for the product",
      "Designed the campaign ordering, analytics, and candidate overview flows",
      "Collaborated directly with developers during implementation",
    ],
    outcome:
      "JobPulse was delivered as a fully functional high-fidelity prototype backed by a documented design system. The platform was validated with users and handed off to developers, resulting in a working web application. The thesis received strong evaluation for both research rigour and design quality.",
  },
  {
    id: 2,
    slug: "kasper",
    title: "KASPER",
    tagline: "Redesigning NTNU's internal quality system for clarity, efficiency, and universal access.",
    role: "Designer",
    year: "2024",
    context: "Course, Design Systems & Universal Design",
    overview: [
      "KASPER is NTNU's internal quality system used by course coordinators and study programme leaders to manage course reports, reference groups, and programme evaluations. The existing interface was dense, inconsistently structured, and difficult to navigate, particularly for infrequent users.",
      "The brief was to redesign KASPER's UI for both mobile and desktop, targeting two distinct user groups. The solution needed to simplify critical workflows while adhering to universal design principles and NTNU's visual identity.",
      "I was responsible for the full design process: from a structured heuristic evaluation of the existing system, through two rounds of user research and usability testing, to a complete hi-fi prototype and design system.",
    ],
    process: [
      {
        phase: "Heuristic Evaluation",
        description:
          "Conducted a structured audit of the existing KASPER interface against Nielsen's 10 usability heuristics. Documented 23 distinct issues across categories including visibility of system status, error prevention, and consistency.",
      },
      {
        phase: "User Research",
        description:
          "Interviewed course coordinators and study programme leaders to understand their real workflows, mental models, and most frequent pain points. Findings revealed navigation complexity and unclear information hierarchy as primary barriers.",
      },
      {
        phase: "Lo-Fi Prototyping",
        description:
          "Produced low-fidelity wireframes covering the core user journeys: writing course reports, managing reference groups, and creating programme reports. Tested with real users to validate structural decisions early.",
      },
      {
        phase: "Iteration",
        description:
          "Synthesised test findings into actionable design changes. Refined the information architecture, simplified the primary navigation, and restructured form layouts to reduce cognitive load.",
      },
      {
        phase: "Hi-Fi Prototype",
        description:
          "Delivered full desktop and mobile designs aligned to NTNU's visual identity. Built an accompanying design system with components for forms, navigation, data tables, and status indicators, documented for future use.",
      },
      {
        phase: "Usability Testing",
        description:
          "Ran a second round of usability tests on the hi-fi prototype. Measured task completion rates and satisfaction scores. Made final refinements based on observed friction points before delivering the completed prototype.",
      },
    ],
    responsibilities: [
      "Conducted heuristic evaluation of the existing KASPER system",
      "Planned and ran user interviews with course coordinators and programme leaders",
      "Designed lo-fi wireframes and facilitated usability testing on them",
      "Synthesised research findings into design decisions",
      "Produced complete hi-fi desktop and mobile designs",
      "Built a component library aligned to NTNU's visual identity",
      "Ran a second round of usability testing and iterated accordingly",
    ],
    outcome:
      "The redesigned KASPER UI significantly reduced task completion time in testing, with users consistently describing it as clearer and more intuitive than the original. Delivered as a documented hi-fi Figma prototype with a reusable design system component library.",
  },
  {
    id: 3,
    slug: "communi",
    title: "CommUni",
    tagline: "Centralising communication and organisation for student associations at NTNU Gjøvik.",
    role: "Designer",
    year: "2023",
    context: "Course, Information Architecture",
    overview: [
      "Student volunteering organisations at NTNU Gjøvik struggled with fragmented communication, both internally between members and board, and externally toward potential new members. Information was scattered across email, Facebook, paper posters, and informal channels with no single source of truth.",
      "CommUni is a mobile service designed to centralise communication, event management, and organisational information for student associations. The service was designed following Garrett's Five Planes framework, ensuring each design decision was grounded in user needs and structured information architecture.",
      "I was responsible for the full design process, from initial research through to a final mobile prototype and complete design manual covering layout, typography, colour, iconography, and the CommUni logo.",
    ],
    process: [
      {
        phase: "Discovery",
        description:
          "Conducted interviews with association leaders and active student members across multiple NTNU Gjøvik clubs. Mapped the communication tools currently in use, identified gaps, and surfaced unmet needs around event coordination and member onboarding.",
      },
      {
        phase: "Strategy & Scope",
        description:
          "Applied Garrett's Layer 1 (Strategy) and Layer 2 (Scope) to define user needs and site objectives. Prioritised core functional requirements: event listings, internal messaging, member management, and external-facing club profiles.",
      },
      {
        phase: "Structure & Skeleton",
        description:
          "Designed the information architecture and sitemap across Garrett's Layers 3 and 4. Developed a clear navigation model, then translated the structure into wireframes covering all primary user journeys for both members and association leaders.",
      },
      {
        phase: "Surface",
        description:
          "Moved from lo-fi wireframes to a high-fidelity mobile prototype. Applied a visual design language that felt friendly and approachable without sacrificing clarity, appropriate for a student audience across a range of contexts.",
      },
      {
        phase: "Design Manual",
        description:
          "Compiled a complete design manual for CommUni documenting the full visual system: grid and layout rules, colour palette with accessibility ratios, typography scale, iconography guidelines, and full logo specification including usage rules and clear space.",
      },
    ],
    responsibilities: [
      "Planned and conducted interviews with student association leaders and members",
      "Built personas and scenarios grounded in research data",
      "Designed sitemap and full information architecture",
      "Applied Garrett's Five Planes as the structural framework throughout",
      "Produced lo-fi prototypes and iterated based on feedback",
      "Designed the final hi-fi mobile prototype",
      "Authored the complete CommUni design manual",
    ],
    outcome:
      "CommUni was delivered as a complete mobile prototype accompanied by a thorough design manual. The project demonstrated a full end-to-end information architecture process and produced a well-documented design system ready for development handoff.",
  },
];

export default projects;
