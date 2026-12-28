"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Download, Menu, Search, X } from "lucide-react";
import { navSections, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { useSearch } from "./search-palette";

export function Header() {
  const { openSearch } = useSearch();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || menuOpen
          ? "border-b border-line bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <div className="container-x flex h-16 items-center gap-3">
        <Link
          href="/#top"
          className="group flex items-center gap-2.5 font-display text-sm font-semibold tracking-tight text-fg"
          onClick={() => setMenuOpen(false)}
        >
          <span className="relative size-8 shrink-0 overflow-hidden rounded-full border border-line bg-elev">
            <Image
              src={site.avatar}
              alt=""
              fill
              sizes="32px"
              className="object-cover"
            />
          </span>
          <span className="hidden sm:block">
            {site.shortName}
            <span className="text-accent">.</span>
          </span>
        </Link>

        <nav aria-label="Sections" className="ml-auto hidden items-center gap-1 lg:flex">
          {navSections.map((section) => (
            <a
              key={section.id}
              href={`/#${section.id}`}
              aria-current={activeSection === section.id ? "true" : undefined}
              className={cn(
                "rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors",
                activeSection === section.id
                  ? "bg-accent-soft text-accent"
                  : "text-muted hover:bg-soft hover:text-fg",
              )}
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div className={cn("flex items-center gap-2", "ml-auto lg:ml-3")}>
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search portfolio"
            title="Search (⌘K)"
            className="flex h-9 items-center gap-2 rounded-xl border border-line bg-elev px-3 text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <Search className="size-4" />
            <kbd className="hidden font-mono text-[10px] sm:block">⌘K</kbd>
          </button>

          <a
            href={site.cv.file}
            download
            className="hidden h-9 items-center gap-2 rounded-xl border border-line bg-elev px-3 text-[13px] font-medium text-fg transition-colors hover:border-line-strong md:flex"
          >
            <Download className="size-3.5" />
            CV
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid size-9 place-items-center rounded-xl border border-line bg-elev text-muted transition-colors hover:border-line-strong hover:text-fg lg:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="border-b border-line bg-bg/95 backdrop-blur-md lg:hidden"
        >
          <nav aria-label="Sections (mobile)" className="container-x grid gap-1 py-4">
            {navSections.map((section) => (
              <a
                key={section.id}
                href={`/#${section.id}`}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-sm font-medium",
                  activeSection === section.id
                    ? "bg-accent-soft text-accent"
                    : "text-muted hover:bg-soft hover:text-fg",
                )}
              >
                {section.label}
              </a>
            ))}
            <a
              href={site.cv.file}
              download
              className="mt-1 flex items-center gap-2 rounded-xl border border-line px-3 py-2.5 text-sm font-medium text-fg"
            >
              <Download className="size-4" />
              Download CV
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
