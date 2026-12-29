// -----------------------------------------------------------------------------
// Site-wide identity & contact points — sourced from Luqman_Hadi_Sudiana_CV_2026.pdf.
// -----------------------------------------------------------------------------

export const site = {
  name: "Luqman Hadi Sudiana",
  shortName: "Luqman Hadi",
  initials: "LH",
  role: "Product & Project Management · Business & System Analysis",
  tagline: "Connecting business, technology, and execution.",
  intro:
    "Product and technology professional with 3–4 years across enterprise technology, banking, SaaS, and digital platforms — translating business needs into structured requirements and coordinated delivery.",
  location: "Bandung, Indonesia",
  availability: "Open to new opportunities",
  url: "https://website-portofolio-hadi.vercel.app",
  email: "luqmanhadi900@gmail.com",
  linkedin: "https://www.linkedin.com/in/luqman-hadi-sudiana",
  whatsapp: "https://wa.me/6281395195668",
  avatar: "/images/hadi-avatar.png",
  cv: {
    file: "/cv/Luqman_Hadi_Sudiana_CV_2026_final_v2.pdf",
    label: "Download CV",
    pages: ["/cv/pages/cv-1.png", "/cv/pages/cv-2.png"],
  },
} as const;

export const navSections = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "additional-experience", label: "Additional" },
  { id: "work", label: "Work" },
  { id: "ai-technology", label: "AI & Tech" },
  { id: "notes", label: "Notes" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navSections)[number]["id"];

/** WhatsApp deep link with an optional pre-filled message. */
export function waLink(message?: string): string {
  if (!message) return site.whatsapp;
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
