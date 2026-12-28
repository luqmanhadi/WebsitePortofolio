// -----------------------------------------------------------------------------
// PLACEHOLDER CONTENT — SKILL.md was not found in the repository. Entries below
// describe work only at a deliberately generic level: no client names, metrics,
// outcomes, or implementation details are claimed. Replace (or remove) these
// with real case studies from SKILL.md before going live.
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
  confidential: boolean;
}

export const workKindLabels: Record<WorkKind, string> = {
  product: "Product",
  project: "Project",
};

export const workItems: WorkItem[] = [
  {
    slug: "b2b-digital-platform",
    kind: "product",
    title: "B2B Digital Platform",
    summary:
      "Product management for a digital platform serving business customers — from problem framing to prioritised, incremental delivery.",
    role: "Product Management",
    context: "Client engagement — details confidential",
    focus: ["Discovery", "Roadmapping", "Stakeholder alignment", "Delivery"],
    overview: [
      "A product engagement summarised at a deliberately high level to respect client confidentiality. Specific scope, client, and timeline details are shared on request.",
      "My remit covered the product management loop: discovery sessions with business stakeholders to frame the problem, shaping and prioritising the roadmap, and supporting delivery teams through successive releases.",
    ],
    highlights: [
      "Discovery with business stakeholders to frame problems and agree success criteria",
      "Roadmap and backlog ownership, with prioritisation tied to business value",
      "Coordination across design, engineering, and business units through release cycles",
      "Release communication and expectation management with stakeholders",
    ],
    confidential: true,
  },
  {
    slug: "internal-product-suite",
    kind: "product",
    title: "Internal Product Suite",
    summary:
      "Product ownership for a suite of internal tools — simplifying team workflows and building feedback loops that kept the suite useful.",
    role: "Product Ownership",
    context: "Internal product work — details confidential",
    focus: ["Requirement definition", "Workflow design", "Adoption", "Iteration"],
    overview: [
      "Ownership of internal-facing products described generically to respect confidentiality. A detailed walkthrough is available on request.",
      "The work centred on understanding how operational teams actually work, removing friction from their core workflows, and establishing feedback loops so each release landed closer to what the teams needed.",
    ],
    highlights: [
      "Stakeholder interviews with internal teams to map real workflows",
      "Requirement definition and prioritisation for incremental improvements",
      "Coordination with engineering on scope and rollout sequencing",
      "Adoption support and structured feedback loops after each release",
    ],
    confidential: true,
  },
  {
    slug: "it-delivery-program",
    kind: "project",
    title: "IT Delivery Program",
    summary:
      "End-to-end project management for an IT delivery program — planning, dependencies, and coordination across teams and vendors.",
    role: "IT Project Management",
    context: "Client engagement — details confidential",
    focus: ["Planning", "Risk management", "Vendor coordination", "Reporting"],
    overview: [
      "A delivery program summarised at a high level to respect confidentiality. Specifics are shared on request.",
      "I owned the delivery mechanics: planning and milestone tracking, surfacing risks and dependencies before they landed, coordinating vendors and internal teams, and keeping stakeholders informed with honest status reporting.",
    ],
    highlights: [
      "Planning and milestone tracking across parallel workstreams",
      "Risk and dependency management with early escalation paths",
      "Coordination between vendors, internal teams, and business stakeholders",
      "Structured status reporting and steering-level communication",
    ],
    confidential: true,
  },
  {
    slug: "system-integration-project",
    kind: "project",
    title: "System Integration Project",
    summary:
      "Connecting business systems end-to-end — interface scoping, dependency mapping, and coordinated testing through go-live.",
    role: "Project Management · Business Analysis",
    context: "Client engagement — details confidential",
    focus: ["Interface scoping", "Dependency mapping", "UAT", "Go-live"],
    overview: [
      "An integration project described at a summary level to respect confidentiality. Details available on request.",
      "The engagement bridged business and technical teams: scoping interfaces and data flows at a requirement level, mapping dependencies between systems, and coordinating acceptance testing up to go-live readiness.",
    ],
    highlights: [
      "Interface and data-flow requirement scoping with technical teams",
      "Cross-system dependency mapping and sequencing",
      "UAT planning and coordination with business users",
      "Go-live readiness checks and rollout support",
    ],
    confidential: true,
  },
  {
    slug: "digital-transformation-initiative",
    kind: "project",
    title: "Digital Transformation Initiative",
    summary:
      "Supporting the move from manual processes to digital workflows — process mapping, requirements, and rollout support.",
    role: "Business Analysis · Project Coordination",
    context: "Client engagement — details confidential",
    focus: ["Process mapping", "Requirements", "Rollout", "Adoption"],
    overview: [
      "A transformation initiative summarised generically to respect confidentiality. Specifics available on request.",
      "I mapped existing manual processes, defined requirements for their digital replacements, and supported the rollout — including coordination and training support for the teams adopting the new workflows.",
    ],
    highlights: [
      "As-is / to-be process mapping with the business teams involved",
      "Requirement documentation for the replacement digital workflows",
      "Rollout sequencing and adoption support",
      "Post-rollout feedback collection and follow-up scoping",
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
