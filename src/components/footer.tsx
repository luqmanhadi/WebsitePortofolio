import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { navSections, site, waLink } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-sm font-semibold text-fg">
            {site.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{site.tagline}</p>
          <p className="mt-4 font-mono text-xs text-subtle">
            © {year} {site.name} · {site.location}
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
          {navSections.map((section) => (
            <Link
              key={section.id}
              href={`/#${section.id}`}
              className="text-muted transition-colors hover:text-fg"
            >
              {section.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-2 text-sm">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted transition-colors hover:text-fg"
          >
            <MessageCircle className="size-4" />
            WhatsApp
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex items-center gap-2 text-muted transition-colors hover:text-fg"
          >
            <Mail className="size-4" />
            {site.email}
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted transition-colors hover:text-fg"
          >
            <ArrowUpRight className="size-4" />
            LinkedIn
          </a>
          <a
            href={site.cv.file}
            download
            className="flex items-center gap-2 text-muted transition-colors hover:text-fg"
          >
            <ArrowUpRight className="size-4" />
            Download CV
          </a>
        </div>
      </div>
    </footer>
  );
}
