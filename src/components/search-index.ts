import { expertiseAreas } from "@/content/expertise";
import { experience } from "@/content/experience";
import { notes } from "@/content/notes";
import { site } from "@/content/site";
import { workItems } from "@/content/work";

export type SearchType =
  | "Section"
  | "Expertise"
  | "Experience"
  | "Product"
  | "Project"
  | "Note"
  | "Action";

export interface SearchItem {
  type: SearchType;
  title: string;
  subtitle?: string;
  keywords: string;
  href: string;
  external?: boolean;
}

const TYPE_ORDER: SearchType[] = [
  "Section",
  "Product",
  "Project",
  "Expertise",
  "Experience",
  "Note",
  "Action",
];

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  items.push(
    {
      type: "Section",
      title: "About",
      subtitle: "Professional overview",
      keywords: "about profile summary who",
      href: "/#about",
    },
    {
      type: "Section",
      title: "Expertise",
      subtitle: "Product, projects, analysis, AI",
      keywords: "expertise skills capabilities strengths",
      href: "/#expertise",
    },
    {
      type: "Section",
      title: "Experience",
      subtitle: "Roles and engagements",
      keywords: "experience timeline career work history",
      href: "/#experience",
    },
    {
      type: "Section",
      title: "Selected work",
      subtitle: "Products and projects",
      keywords: "work portfolio products projects case studies",
      href: "/#work",
    },
    {
      type: "Section",
      title: "AI & Technology",
      subtitle: "AI exposure, systems, integration",
      keywords: "ai technology systems integration tools",
      href: "/#ai-technology",
    },
    {
      type: "Section",
      title: "Notes",
      subtitle: "Professional insights",
      keywords: "notes insights blog thoughts",
      href: "/#notes",
    },
    {
      type: "Section",
      title: "Contact",
      subtitle: "Email and LinkedIn",
      keywords: "contact email linkedin reach hire",
      href: "/#contact",
    },
  );

  for (const area of expertiseAreas) {
    items.push({
      type: "Expertise",
      title: area.title,
      subtitle: area.summary,
      keywords: [area.title, ...area.capabilities].join(" ").toLowerCase(),
      href: "/#expertise",
    });
  }

  for (const entry of experience) {
    items.push({
      type: "Experience",
      title: `${entry.role} — ${entry.org}`,
      subtitle: entry.summary,
      keywords: [entry.role, entry.org, entry.kind, ...entry.tags]
        .join(" ")
        .toLowerCase(),
      href: "/#experience",
    });
  }

  for (const item of workItems) {
    items.push({
      type: item.kind === "product" ? "Product" : "Project",
      title: item.title,
      subtitle: item.summary,
      keywords: [item.title, item.summary, item.role, ...item.focus]
        .join(" ")
        .toLowerCase(),
      href: `/work/${item.slug}`,
    });
  }

  for (const note of notes) {
    items.push({
      type: "Note",
      title: note.title,
      subtitle: note.excerpt,
      keywords: [note.title, note.excerpt, note.tag].join(" ").toLowerCase(),
      href: "/#notes",
    });
  }

  items.push(
    {
      type: "Action",
      title: "Download CV",
      subtitle: "PDF résumé",
      keywords: "cv resume download pdf curriculum vitae",
      href: site.cv.file,
      external: true,
    },
    {
      type: "Action",
      title: "Email me",
      subtitle: site.email,
      keywords: "email mail contact hello",
      href: `mailto:${site.email}`,
      external: true,
    },
    {
      type: "Action",
      title: "Open LinkedIn",
      subtitle: site.linkedin.replace("https://", ""),
      keywords: "linkedin social profile network",
      href: site.linkedin,
      external: true,
    },
  );

  return items;
}

export function searchContent(query: string, index: SearchItem[]): SearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);

  return index
    .map((item) => {
      const haystack = `${item.title} ${item.subtitle ?? ""} ${item.keywords}`.toLowerCase();
      let score = 0;
      for (const term of terms) {
        const idx = haystack.indexOf(term);
        if (idx === -1) return null;
        score += idx === 0 ? 3 : 1;
      }
      if (item.title.toLowerCase().startsWith(q)) score += 4;
      return { item, score };
    })
    .filter((r): r is { item: SearchItem; score: number } => r !== null)
    .sort(
      (a, b) =>
        b.score - a.score ||
        TYPE_ORDER.indexOf(a.item.type) - TYPE_ORDER.indexOf(b.item.type),
    )
    .map((r) => r.item)
    .slice(0, 12);
}
