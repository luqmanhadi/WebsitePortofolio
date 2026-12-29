import { expertiseAreas } from "@/content/expertise";
import {
  additionalExperience,
  experience,
} from "@/content/experience";
import { certificates, education, leadership } from "@/content/credentials";
import { notes } from "@/content/notes";
import { site } from "@/content/site";
import { workItems } from "@/content/work";

export type SearchType =
  | "Section"
  | "Expertise"
  | "Experience"
  | "Engagement"
  | "Product"
  | "Project"
  | "Credential"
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
  "Engagement",
  "Credential",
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
      subtitle: "Professional roles",
      keywords: "experience timeline career employment work history",
      href: "/#experience",
    },
    {
      type: "Section",
      title: "Additional experience",
      subtitle: "Freelance & project-based engagements",
      keywords:
        "freelance project-based engagement side additional lincah melangkah olute amplop duit gunung elang gading pradipta",
      href: "/#additional-experience",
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
      subtitle: "AI workflows, systems, integration",
      keywords: "ai technology systems integration tools agentic",
      href: "/#ai-technology",
    },
    {
      type: "Section",
      title: "Certificates & education",
      subtitle: "Credentials and leadership",
      keywords: "certificate certification education degree leadership telkom itb",
      href: "/#credentials",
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
      subtitle: `${entry.period} · ${entry.summary}`,
      keywords: [entry.role, entry.org, entry.period, ...entry.tags]
        .join(" ")
        .toLowerCase(),
      href: "/#experience",
    });
  }

  for (const engagement of additionalExperience) {
    items.push({
      type: "Engagement",
      title: `${engagement.org} — ${engagement.role}`,
      subtitle: `${engagement.type} · ${engagement.period}`,
      keywords: [
        engagement.org,
        engagement.role,
        engagement.type,
        engagement.period,
        engagement.summary,
        ...(engagement.points ?? []),
        ...(engagement.products?.flatMap((p) => [p.name, p.descriptor, ...p.points]) ?? []),
        engagement.keywords,
      ]
        .join(" ")
        .toLowerCase(),
      href: "/#additional-experience",
    });
  }

  for (const item of workItems) {
    items.push({
      type: item.kind === "product" ? "Product" : "Project",
      title: item.title,
      subtitle: item.summary,
      keywords: [item.title, item.summary, item.role, item.context, ...item.focus]
        .join(" ")
        .toLowerCase(),
      href: `/work/${item.slug}`,
    });
  }

  for (const certificate of certificates) {
    items.push({
      type: "Credential",
      title: certificate.title,
      subtitle: `Certificate${certificate.issuer ? ` · ${certificate.issuer}` : ""}${certificate.year ? ` · ${certificate.year}` : ""}`,
      keywords: `certificate certification ${certificate.title} ${certificate.issuer ?? ""} ${certificate.year ?? ""}`.toLowerCase(),
      href: "/#credentials",
    });
  }

  for (const entry of education) {
    items.push({
      type: "Credential",
      title: entry.degree,
      subtitle: `${entry.institution}${entry.period ? ` · ${entry.period}` : ""}`,
      keywords: `education degree ${entry.degree} ${entry.institution}`.toLowerCase(),
      href: "/#credentials",
    });
  }

  for (const entry of leadership) {
    items.push({
      type: "Credential",
      title: entry.role,
      subtitle: `${entry.org}${entry.period ? ` · ${entry.period}` : ""}`,
      keywords: `leadership ${entry.role} ${entry.org}`.toLowerCase(),
      href: "/#credentials",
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
      title: "Preview CV",
      subtitle: "Read the résumé on the page",
      keywords: "cv resume preview view read pdf curriculum vitae",
      href: "/#resume",
    },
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
      title: "Chat on WhatsApp",
      subtitle: "Fastest reply",
      keywords: "whatsapp wa chat message contact hello quick",
      href: site.whatsapp,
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
