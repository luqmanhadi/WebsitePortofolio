// -----------------------------------------------------------------------------
// Selected work — products and projects sourced from
// Luqman_Hadi_Sudiana_CV_2026.pdf. Case studies describe only scope and
// responsibilities documented in the CV; no metrics or outcomes are claimed.
// Client-confidential items are summarized at a deliberately high level.
// -----------------------------------------------------------------------------

export type WorkKind = "product" | "project";

export interface WorkItem {
  slug: string;
  kind: WorkKind;
  title: string;
  summary: string;
  role: string;
  context: string;
  focus: string[];
  overview: string[];
  highlights: string[];
  confidential?: boolean;
}

export const workKindLabels: Record<WorkKind, string> = {
  product: "Product",
  project: "Project",
};

export const workItems: WorkItem[] = [
  // ── Products ────────────────────────────────────────────────────────────
  {
    slug: "omnichannel-chat-ticketing",
    kind: "product",
    title: "Omnichannel Chat Ticketing",
    summary:
      "SaaS omnichannel ticketing product — system analysis, structured requirements, and delivery coordination across Agile squads.",
    role: "Business Analyst & Project Manager",
    context: "OrderFaz — SaaS portfolio",
    focus: ["System analysis", "PRD · BRD · TRD", "Agile squads"],
    overview: [
      "One of three SaaS offerings at OrderFaz where I ran system analysis: an omnichannel chat-ticketing product that consolidates customer conversations into manageable tickets.",
      "My contribution covered the analysis and coordination layer — translating the product concept into PRDs, BRDs, TRDs, ERDs, and system flows, and keeping four Agile squads aligned as the product evolved.",
    ],
    highlights: [
      "System analysis and end-to-end system flows for the ticketing product",
      "PRD, BRD, TRD, and ERD preparation",
      "Coordination across four Agile squads during delivery",
      "Supported development of AI-enabled chat-ticketing capabilities",
    ],
  },
  {
    slug: "ai-based-mis",
    kind: "product",
    title: "AI-Based MIS",
    summary:
      "AI-enabled management information system and decision-support product — scoped and analyzed at the requirements level.",
    role: "Business Analyst & Project Manager",
    context: "OrderFaz — SaaS portfolio",
    focus: ["Requirements", "System analysis", "Decision support"],
    overview: [
      "An AI-enabled management information system within OrderFaz's SaaS portfolio, providing decision support for business operations.",
      "I scoped the product at the requirements level — defining what the system needed to present, where AI-assisted analysis would support decisions, and how the information flows connected to the rest of the portfolio. The AI engineering itself sat with the development teams; my role was making the requirements precise enough to build against.",
    ],
    highlights: [
      "Requirements definition for an AI-enabled decision-support system",
      "System analysis and information-flow mapping",
      "Alignment between business expectations and technical delivery",
    ],
  },
  {
    slug: "courier-aggregator-platform",
    kind: "product",
    title: "Courier Aggregator Platform",
    summary:
      "Platform aggregating courier partners — API integration coordination for real-time shipment tracking.",
    role: "Business Analyst & Project Manager",
    context: "OrderFaz — SaaS portfolio",
    focus: ["API integration", "Coordination", "System flows"],
    overview: [
      "The third SaaS offering in OrderFaz's portfolio: a platform that aggregates multiple courier partners behind one integration surface for shippers.",
      "I coordinated courier-partner API integrations to support real-time shipment tracking — translating each partner's technical documentation into integration requirements and keeping development and partners moving in step.",
    ],
    highlights: [
      "Coordination of courier-partner API integrations",
      "Requirements for real-time shipment tracking",
      "Integration requirement documentation across partners",
    ],
  },
  {
    slug: "academic-information-system",
    kind: "product",
    title: "Academic Information System",
    summary:
      "Modular, SaaS-based academic information system — taken from concept through implementation as Product Owner / Business Analyst.",
    role: "Product Owner / Business Analyst",
    context: "Suteki Technology",
    focus: ["Product scope", "UX validation", "ERD"],
    overview: [
      "A modular, SaaS-based Academic Information System delivered from concept through implementation for education-sector clients.",
      "As Product Owner / Business Analyst I managed product scope, business requirements, user research, and UX validation — and developed the system-level ERD and information architecture that kept product and UX implementation consistent across modules.",
    ],
    highlights: [
      "Product scope and business requirements management",
      "User research and UX validation",
      "Documentation standards that accelerated development by 40%",
      "System-level ERD and information architecture",
      "Coordination across business, engineering, and design stakeholders",
      "Roadmaps and milestone-based delivery plans",
    ],
  },
  {
    slug: "internal-performance-dashboard",
    kind: "product",
    title: "Internal Performance Dashboard",
    summary:
      "Internal admin dashboard giving departments visibility into performance — from requirements definition through implementation support.",
    role: "Product Owner / Business Analyst",
    context: "Suteki Technology",
    focus: ["Requirements", "Internal tools"],
    overview: [
      "An internal admin dashboard built to give management visibility into performance across departments.",
      "I defined the requirements for the dashboard — what each department needed to see, how performance data should be organized, and what the information architecture required to keep the views meaningful rather than noisy.",
    ],
    highlights: [
      "Requirements definition for cross-department performance visibility",
      "Information architecture for internal reporting views",
    ],
  },
  {
    slug: "lincah-id",
    kind: "product",
    title: "Lincah.id",
    summary:
      "Shipping & logistics aggregator — requirements documentation, data connectivity research, and shipping-status standardization.",
    role: "Project Manager (Freelance)",
    context: "Freelance engagement — shared company workstream",
    focus: ["Requirements", "Data connectivity", "Standardization"],
    overview: [
      "Lincah.id is a shipping and logistics aggregator that connects businesses with multiple logistics providers through one platform.",
      "As freelance Project Manager I prepared the product and requirements documentation, researched logistics and shipping data connectivity, and worked with development teams on shipping-status parameter standardization and system integration.",
    ],
    highlights: [
      "Product and requirements documentation",
      "Logistics and shipping data connectivity research",
      "Shipping-status parameter standardization",
      "Coordination with development teams on system integration",
    ],
  },
  {
    slug: "melangkah",
    kind: "product",
    title: "Melangkah",
    summary:
      "Digital advertising management platform — requirements for Meta Business Manager API integration, payments, creatives, and campaign workflows.",
    role: "Project Manager (Freelance)",
    context: "Freelance engagement — shared company workstream",
    focus: ["Meta API requirements", "Payment workflows", "Campaign management"],
    overview: [
      "Melangkah is a digital advertising management platform that lets teams run and manage campaigns through one product.",
      "As freelance Project Manager I managed the product requirements: workflows involving Meta Business Manager API integration, advertising payment and top-up flows, creative asset submission, and campaign management through the platform.",
    ],
    highlights: [
      "Product requirements management",
      "Meta Business Manager API integration requirements",
      "Advertising payment and top-up workflows",
      "Creative asset submission workflows",
      "Campaign management through the platform",
    ],
  },
  {
    slug: "amplop-duit",
    kind: "product",
    title: "Amplop Duit",
    summary:
      "Digital product developed end-to-end — design systems, user research, usability testing, and gamification.",
    role: "Product Development (Project-based)",
    context: "Project-based engagement",
    focus: ["Design systems", "UX research", "Gamification"],
    overview: [
      "Amplop Duit is a digital product I supported end-to-end on a project basis, from design foundations to validated user experience.",
      "My contribution covered building out the design system, running user research and usability testing, and driving gamification initiatives to support engagement.",
    ],
    highlights: [
      "End-to-end product development support",
      "Design system development",
      "User research and usability testing",
      "Gamification initiatives",
    ],
  },
  {
    slug: "cakra-generic-feature",
    kind: "product",
    title: "CAKRA Generic Feature",
    summary:
      "License-management capability covering the license lifecycle and integration needs across internal products.",
    role: "Product & Project Management",
    context: "Tritonik",
    focus: ["License lifecycle", "Integration", "Internal products"],
    overview: [
      "CAKRA Generic Feature is a license-management capability at Tritonik — a shared foundation covering license lifecycle and the integration needs of internal products.",
      "I support the capability's definition and coordination, including how it serves internal products such as NawaRecon and Sentri.",
    ],
    highlights: [
      "License lifecycle requirement definition",
      "Integration needs across internal products (including NawaRecon and Sentri)",
      "Cross-product coordination for a reusable capability",
    ],
  },

  // ── Projects ────────────────────────────────────────────────────────────
  {
    slug: "telkomsel-data-warehouse-modernization",
    kind: "project",
    title: "Telkomsel Data Warehouse Modernization",
    summary:
      "Enterprise data-platform modernization project — workstream tracking, scope coordination, and SIT/UAT-related activities.",
    role: "Product & Project Management",
    context: "Tritonik — enterprise data platform",
    focus: ["Workstream tracking", "Dependencies", "SIT/UAT"],
    overview: [
      "A data warehouse modernization project delivered for Telkomsel, spanning multiple coordinated workstreams on an enterprise data platform.",
      "I coordinate the project side: managing 10+ people across multiple companies and vendors, tracking workstreams, scope, dependencies, and stakeholder alignment — including SIT/UAT-related activities across the teams involved.",
    ],
    highlights: [
      "Managing 10+ people across multiple companies and vendors",
      "Workstream tracking across the modernization program",
      "Scope coordination and dependency follow-up",
      "Stakeholder alignment across teams",
      "SIT/UAT-related activity coordination",
    ],
  },
  {
    slug: "banking-integration-initiatives",
    kind: "project",
    title: "Banking Integration Initiatives",
    summary:
      "Business–IT alignment for core banking integration and CRM optimization at Bank Syariah Indonesia.",
    role: "IT Business Partner",
    context: "PT Bank Syariah Indonesia Tbk.",
    focus: ["Core banking", "CRM", "Enterprise architecture"],
    overview: [
      "A set of integration and optimization initiatives at Bank Syariah Indonesia, supported through the IT Business Partner role.",
      "My contribution spanned Safe Deposit Box integration with core banking, CRM OASE optimization, and PSLA-related pre-populated data and ESKPR auto-generation — with requirements validation and technical coordination aligned to enterprise architecture guidance.",
    ],
    highlights: [
      "Safe Deposit Box integration with core banking",
      "CRM OASE optimization support",
      "PSLA pre-populated data and ESKPR auto-generation",
      "Requirements validation and technical coordination across teams",
    ],
  },
  {
    slug: "standard-user-management-repository",
    kind: "project",
    title: "Standard User Management Repository",
    summary:
      "MVP definition of a reusable user-management library foundation for standardized capabilities across projects.",
    role: "Product & Project Management",
    context: "Tritonik — internal MVP",
    focus: ["MVP definition", "Standardization", "Reusable library"],
    overview: [
      "An internal MVP at Tritonik: a reusable library foundation meant to standardize user-management capabilities across projects.",
      "I contributed to the definition of the MVP — scoping what a shared user-management foundation needed to cover so project teams could adopt it instead of rebuilding the same capability.",
    ],
    highlights: [
      "MVP scope definition for a reusable user-management foundation",
      "Standardization direction across projects",
    ],
  },
  {
    slug: "data-mediation",
    kind: "project",
    title: "Data Mediation",
    summary:
      "Data mediation project — deliberately summarized at a high level due to confidentiality.",
    role: "Product & Project Management",
    context: "Tritonik — confidential",
    focus: ["Coordination", "Confidential scope"],
    overview: [
      "This project is intentionally kept at a high level in public materials due to confidentiality.",
      "I support the project's coordination — tracking timelines, issues, and follow-ups across product and project workstreams. Specific scope, architecture, and timeline details are available in a conversation under appropriate disclosure.",
    ],
    highlights: [
      "Timeline, issue, and follow-up tracking across product and project workstreams",
      "Details shared on request under appropriate disclosure",
    ],
    confidential: true,
  },
];

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return workItems.find((w) => w.slug === slug);
}

export function getRelatedWork(item: WorkItem, limit = 2): WorkItem[] {
  const sameKind = workItems.filter(
    (w) => w.slug !== item.slug && w.kind === item.kind,
  );
  const others = workItems.filter((w) => w.slug !== item.slug && w.kind !== item.kind);
  return [...sameKind, ...others].slice(0, limit);
}
