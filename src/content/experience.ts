// -----------------------------------------------------------------------------
// Experience data — sourced from Luqman_Hadi_Sudiana_CV_2026.pdf.
// Professional (employment) roles and additional freelance / project-based
// engagements are kept separate by design.
// -----------------------------------------------------------------------------

export interface ExperienceEntry {
  role: string;
  org: string;
  period: string;
  current?: boolean;
  summary: string;
  tags: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Product & Project Management",
    org: "Tritonik",
    period: "Mar 2026 – Present",
    current: true,
    summary:
      "Managing 10+ people across multiple companies and vendors on the Telkomsel Data Warehouse Modernization project, while coordinating product and project workstreams across license management, data mediation, and enterprise data-platform initiatives.",
    tags: ["License management", "Data platform", "10+ people coordination", "SIT/UAT"],
  },
  {
    role: "Product Owner / Business Analyst",
    org: "Suteki Technology",
    period: "Sep–Nov 2025 (Freelance) · Jan–Mar 2026 (Full-time)",
    summary:
      "Owned product scope, business requirements, user research, and UX validation for digital product initiatives — including a modular SaaS Academic Information System delivered from concept through implementation. Created documentation standards that accelerated development by 40% by improving product–development communication.",
    tags: ["Product ownership", "SaaS", "ERD & information architecture"],
  },
  {
    role: "IT Business Partner",
    org: "PT Bank Syariah Indonesia Tbk.",
    period: "Apr – Nov 2025",
    summary:
      "Supported business–IT alignment through demand analysis, requirements documentation, and stakeholder coordination — contributing to Safe Deposit Box integration with core banking and CRM OASE optimization.",
    tags: ["IT business partnering", "Core banking", "Requirements"],
  },
  {
    role: "Business Analyst & Project Manager",
    org: "OrderFaz",
    period: "May 2024 – May 2025",
    summary:
      "Conducted system analysis across three SaaS offerings, coordinated four Agile squads, and prepared PRDs, BRDs, TRDs, ERDs, and system flows — including AI-enabled decision support and courier-partner API integrations.",
    tags: ["Business analysis", "Agile squads", "PRD · BRD · TRD · ERD"],
  },
];

// -----------------------------------------------------------------------------
// Additional experience — freelance, project-based, and additional professional
// engagements. Not full-time employment; presented separately on purpose.
// -----------------------------------------------------------------------------

export type EngagementType = "Freelance" | "Project-based" | "Additional Role";

export interface EngagementProduct {
  name: string;
  descriptor: string;
  points: string[];
}

export interface AdditionalEngagement {
  org: string;
  role: string;
  period: string;
  type: EngagementType;
  note?: string;
  summary: string;
  points?: string[];
  /** Product workstreams nested under a single company engagement. */
  products?: EngagementProduct[];
  keywords: string;
}

export const additionalExperience: AdditionalEngagement[] = [
  {
    org: "OLUTE.CO",
    role: "Business Analyst & Tech Strategy",
    period: "Dec 2022 – Jun 2025",
    type: "Additional Role",
    summary:
      "Helped shape the technical direction of the business through roadmap and architecture guidance.",
    points: [
      "Technical roadmap recommendations",
      "System architecture direction",
      "Business and engineering alignment",
    ],
    keywords: "olute tech strategy roadmap architecture business analyst",
  },
  {
    org: "Lincah.id & Melangkah",
    role: "Project Manager (Freelance)",
    period: "Sep 2024 – Mar 2025",
    type: "Freelance",
    note: "Two product workstreams under one company engagement",
    summary:
      "Ran product and project management for two products owned by the same company — a shipping & logistics aggregator and a digital advertising management platform.",
    products: [
      {
        name: "Lincah.id",
        descriptor: "Shipping & Logistics Aggregator",
        points: [
          "Product and requirements documentation",
          "Logistics and shipping data connectivity research",
          "Shipping-status parameter standardization",
          "Coordination with development teams on system integration",
        ],
      },
      {
        name: "Melangkah",
        descriptor: "Digital Advertising Management Platform",
        points: [
          "Product requirements management",
          "Meta Business Manager API integration requirements",
          "Advertising payment and top-up workflows",
          "Creative asset submission and campaign management workflows",
        ],
      },
    ],
    keywords:
      "lincah melangkah shipping logistics aggregator advertising meta business manager api freelance project manager",
  },
  {
    org: "Amplop Duit",
    role: "Product Development (Project-based)",
    period: "Dec 2022 – Jan 2024",
    type: "Project-based",
    summary:
      "Supported product development end-to-end, from design foundations to validated UX.",
    points: [
      "End-to-end product development support",
      "Design systems",
      "User research and usability testing",
      "Gamification initiatives",
    ],
    keywords: "amplop duit product development design system ux research usability gamification",
  },
  {
    org: "PT Gading Pradipta Utama",
    role: "Business Development & Analyst",
    period: "Feb 2022 – Dec 2023",
    type: "Additional Role",
    summary:
      "Bridged business development and analysis across digital product initiatives.",
    points: [
      "Digital product development",
      "User research",
      "System architecture",
      "PRD preparation",
      "Business stakeholder alignment",
    ],
    keywords: "gading pradipta utama business development analyst prd system architecture user research",
  },
  {
    org: "PT Gunung Elang Indah",
    role: "Project Manager (Project-based)",
    period: "Jan 2022 – Jan 2023",
    type: "Project-based",
    summary:
      "Managed software project delivery with structured planning and risk awareness.",
    points: [
      "SDLC and Agile project management",
      "Project planning and resource coordination",
      "Timeline tracking and risk analysis",
    ],
    keywords: "gunung elang indah sdlc agile project planning resource coordination risk analysis",
  },
];
