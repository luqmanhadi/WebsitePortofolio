"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, ChevronDown, Layers } from "lucide-react";
import { additionalExperience } from "@/content/experience";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const TYPE_BADGE: Record<string, string> = {
  Freelance: "border-accent/50 bg-accent-soft text-accent",
  "Project-based": "border-accent-2/50 bg-accent-2-soft text-accent-2",
  "Additional Role": "border-line-strong bg-soft text-muted",
};

function EngagementCard({
  index,
  org,
  role,
  period,
  type,
  note,
  summary,
  points,
  products,
}: {
  index: number;
  org: string;
  role: string;
  period: string;
  type: string;
  note?: string;
  summary: string;
  points?: string[];
  products?: Array<{ name: string; descriptor: string; points: string[] }>;
}) {
  const [open, setOpen] = useState(Boolean(products?.length));
  const hasDetails = Boolean(points?.length) || Boolean(products?.length);
  const detailId = `engagement-details-${index}`;

  return (
    <div className="card card-hover overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={detailId}
        className="flex w-full items-start gap-4 p-5 text-left md:p-6"
      >
        <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-soft text-subtle">
          <Briefcase className="size-4" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="font-display text-[15px] font-semibold text-fg md:text-base">
              {org}
            </span>
            <span className="font-mono text-[11px] text-subtle">{period}</span>
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-medium text-muted">{role}</span>
            <span
              className={cn(
                "rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em]",
                TYPE_BADGE[type],
              )}
            >
              {type}
            </span>
          </span>
          {note ? (
            <span className="mt-1 block text-[12px] text-subtle">{note}</span>
          ) : null}
        </span>
        <ChevronDown
          aria-hidden
          className={cn(
            "mt-1 size-4 shrink-0 text-subtle transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && hasDetails ? (
          <motion.div
            id={detailId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="overflow-hidden"
          >
            <div className="border-t border-line px-5 pb-5 pt-4 md:px-6 md:pb-6">
              <p className="text-sm leading-relaxed text-muted">{summary}</p>

              {products?.length ? (
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {products.map((product) => (
                    <div
                      key={product.name}
                      className="rounded-2xl border border-line bg-soft/60 p-4"
                    >
                      <p className="flex items-center gap-2 text-sm font-semibold text-fg">
                        <Layers className="size-3.5 shrink-0 text-accent" aria-hidden />
                        {product.name}
                      </p>
                      <p className="mt-0.5 pl-[22px] text-[12px] text-subtle">
                        {product.descriptor}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {product.points.map((point) => (
                          <li
                            key={point}
                            className="flex gap-2 text-[13px] leading-relaxed text-muted"
                          >
                            <span
                              aria-hidden
                              className="mt-[7px] size-1 shrink-0 rounded-full bg-accent"
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}

              {points?.length ? (
                <ul className="mt-4 space-y-1.5">
                  {points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-[13px] leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden
                        className="mt-[7px] size-1 shrink-0 rounded-full bg-accent"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function AdditionalExperience() {
  return (
    <section id="additional-experience" className="py-10 md:py-14">
      <div className="container-x">
        <SectionHeading
          eyebrow="Additional experience"
          title="Freelance, project-based & additional engagements."
          description="Project work and additional roles alongside full-time positions — shown as engagements, not separate employers."
        />
        <div className="mx-auto grid max-w-3xl gap-4">
          {additionalExperience.map((engagement, index) => (
            <Reveal key={engagement.org} delay={index * 0.04}>
              <EngagementCard index={index} {...engagement} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
