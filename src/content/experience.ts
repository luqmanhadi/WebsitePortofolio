// -----------------------------------------------------------------------------
// PLACEHOLDER CONTENT — the SKILL.md source of truth was not found in the
// repository, so entries below describe experience only at the level given in
// the project brief (professional + freelance, product/project/BA/SA roles).
// Replace with real roles, companies, and dates from SKILL.md.
// -----------------------------------------------------------------------------

export interface ExperienceEntry {
  role: string;
  org: string;
  period: string;
  kind: "professional" | "freelance";
  current?: boolean;
  summary: string;
  tags: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Product & Project Management",
    org: "Professional experience",
    period: "Details in CV",
    kind: "professional",
    current: true,
    summary:
      "Full-time roles across product management and IT project delivery — owning roadmaps, coordinating delivery teams, and translating business needs into shipped digital products.",
    tags: ["Product", "Delivery", "Business analysis"],
  },
  {
    role: "Product & Project Consultant",
    org: "Freelance & independent engagements",
    period: "Details in CV",
    kind: "freelance",
    summary:
      "Independent engagements helping teams and businesses scope, plan, and deliver digital products — from requirement definition to delivery coordination.",
    tags: ["Consulting", "Scoping", "Delivery coordination"],
  },
];
