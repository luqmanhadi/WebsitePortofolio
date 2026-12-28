"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { workItems, workKindLabels, type WorkKind } from "@/content/work";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

type Filter = "all" | WorkKind;

const FILTERS: Array<{ value: Filter; label: string }> = [
  { value: "all", label: "All work" },
  { value: "product", label: "Products" },
  { value: "project", label: "Projects" },
];

const KIND_BADGE: Record<WorkKind, string> = {
  product: "border-accent/50 bg-accent-soft text-accent",
  project: "border-accent-2/50 bg-accent-2-soft text-accent-2",
};

export function Work() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = workItems.filter((item) => filter === "all" || item.kind === filter);

  return (
    <section id="work" className="py-14 md:py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Selected work"
          title="Products I've shaped. Projects I've steered."
          description="Engagements are described at a summary level to protect confidential details — happy to walk through specifics on a call."
        />

        <Reveal className="mb-8 flex flex-wrap items-center gap-2">
          <div role="tablist" aria-label="Filter work" className="flex gap-1 rounded-2xl border border-line bg-elev p-1">
            {FILTERS.map((option) => {
              const isActive = filter === option.value;
              const count =
                option.value === "all"
                  ? workItems.length
                  : workItems.filter((item) => item.kind === option.value).length;
              return (
                <button
                  key={option.value}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  className={cn(
                    "relative rounded-xl px-4 py-2 text-sm font-medium transition-colors",
                    isActive ? "text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="work-filter-pill"
                      className="absolute inset-0 rounded-xl bg-accent-soft ring-1 ring-accent/40"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative">
                    {option.label}
                    <span className="ml-1.5 font-mono text-[11px] text-subtle">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.li
                layout
                key={item.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                <Link
                  href={`/work/${item.slug}`}
                  className="card card-hover group flex h-full flex-col p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em]",
                        KIND_BADGE[item.kind],
                      )}
                    >
                      {workKindLabels[item.kind]}
                    </span>
                    <ArrowUpRight className="size-4 text-subtle transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.focus.slice(0, 3).map((tag) => (
                      <span key={tag} className="chip !px-2.5 !text-[11px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {item.confidential ? (
                    <p className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-subtle">
                      <Lock className="size-3" />
                      Details on request
                    </p>
                  ) : null}
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal delay={0.08} className="mt-8">
          <p className="text-sm text-subtle">
            Looking for something specific? Press{" "}
            <kbd className="rounded-md border border-line bg-elev px-1.5 py-0.5 font-mono text-[11px]">
              ⌘K
            </kbd>{" "}
            to search everything.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
