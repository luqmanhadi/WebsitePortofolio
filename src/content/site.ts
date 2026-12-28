// -----------------------------------------------------------------------------
// Site-wide identity & contact points.
//
// NOTE: The referenced skill file `.opencode/skills/luqman-portfolio-builder/
// SKILL.md` was not present in the repository when this site was built, so the
// values below are limited to what was provided in the project brief.
// Replace the TODO items with real data before going live.
// -----------------------------------------------------------------------------

export const site = {
  name: "Luqman Hadi Sudiana",
  shortName: "Luqman Hadi",
  initials: "LH",
  role: "Product & Project Management",
  tagline: "Connecting business, technology, and execution.",
  intro:
    "I turn business problems into well-scoped digital products — and keep delivery honest, from discovery to release.",
  location: "Indonesia",
  availability: "Open to new opportunities",
  // TODO: Replace with the real public site URL (SKILL.md / hosting domain).
  url: "https://luqmanhadi.example.com",
  // TODO: Replace with the real email address.
  email: "hello@example.com",
  // TODO: Replace with the real LinkedIn profile URL.
  linkedin: "https://www.linkedin.com/in/your-handle",
  avatar: "/images/hadi-avatar.png",
  cv: {
    file: "/cv/Luqman-Hadi-Sudiana-CV.pdf",
    label: "Download CV",
  },
} as const;

export const navSections = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "ai-technology", label: "AI & Tech" },
  { id: "notes", label: "Notes" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navSections)[number]["id"];
