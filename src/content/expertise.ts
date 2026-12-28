export interface ExpertiseArea {
  id: string;
  index: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: "product-management",
    index: "01",
    title: "Product Management",
    summary:
      "Owning the full product loop — framing the problem, shaping the solution, and shepherding it through delivery with the team.",
    capabilities: [
      "Discovery & problem framing",
      "Roadmapping & prioritisation",
      "Backlog ownership",
      "Stakeholder alignment",
      "Release management",
    ],
  },
  {
    id: "project-management",
    index: "02",
    title: "IT Project Management",
    summary:
      "Keeping delivery predictable — plans people can trust, risks surfaced early, and communication that keeps everyone oriented.",
    capabilities: [
      "Planning & scheduling",
      "Risk & dependency management",
      "Vendor & resource coordination",
      "Sprint / delivery cadence",
      "Status reporting",
    ],
  },
  {
    id: "business-analysis",
    index: "03",
    title: "Business Analysis",
    summary:
      "Translating business intent into clear, testable requirements — and making sure the build answers the original problem.",
    capabilities: [
      "Requirement gathering & documentation",
      "Process mapping (as-is / to-be)",
      "User stories & acceptance criteria",
      "Stakeholder workshops",
      "UAT coordination",
    ],
  },
  {
    id: "system-analysis",
    index: "04",
    title: "System Analysis",
    summary:
      "Working in the space between business and engineering — mapping workflows, data, and integration points into designs teams can build against.",
    capabilities: [
      "System workflow design",
      "Data & integration scoping",
      "Interface requirement definition",
      "Solution validation with engineers",
      "Gap & impact analysis",
    ],
  },
  {
    id: "ai-enabled-products",
    index: "05",
    title: "AI-enabled Products",
    summary:
      "Bringing AI into products deliberately — identifying where it genuinely helps, scoping features around it, and keeping humans in the loop.",
    capabilities: [
      "AI use-case identification",
      "Feature scoping around AI capabilities",
      "AI tooling evaluation",
      "Human-in-the-loop workflow design",
      "Responsible-use awareness",
    ],
  },
];
