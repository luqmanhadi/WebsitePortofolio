"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { expertiseAreas } from "@/content/expertise";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export function Expertise() {
  const [activeId, setActiveId] = useState<string>(expertiseAreas[0].id);
  const active = expertiseAreas.find((area) => area.id === activeId) ?? expertiseAreas[0];

  return (
    <section id="expertise" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Expertise"
          title="Five disciplines, one job: making delivery make sense."
          description="Select an area to see how I apply it."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          <Reveal className="flex flex-col gap-2">
            {expertiseAreas.map((area) => {
              const isActive = area.id === activeId;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setActiveId(area.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "group flex items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-200",
                    isActive
                      ? "border-accent/50 bg-accent-soft"
                      : "border-line bg-elev hover:border-line-strong hover:bg-soft",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-xs",
                      isActive ? "text-accent" : "text-subtle",
                    )}
                  >
                    {area.index}
                  </span>
                  <span
                    className={cn(
                      "flex-1 font-display text-[15px] font-medium md:text-base",
                      isActive ? "text-fg" : "text-muted group-hover:text-fg",
                    )}
                  >
                    {area.title}
                  </span>
                  <span
                    className={cn(
                      "size-1.5 rounded-full transition-colors",
                      isActive ? "bg-accent" : "bg-line-strong group-hover:bg-subtle",
                    )}
                    aria-hidden
                  />
                </button>
              );
            })}
          </Reveal>

          <Reveal delay={0.08} className="lg:sticky lg:top-28 lg:self-start">
            <div className="card min-h-[300px] p-7 md:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
                >
                  <p className="font-mono text-xs text-subtle">{active.index}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-fg">
                    {active.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted">{active.summary}</p>
                  <div className="hairline my-6" />
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
                    Capabilities
                  </p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {active.capabilities.map((capability) => (
                      <li key={capability} className="flex items-start gap-2 text-sm text-muted">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-accent-2" />
                        {capability}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
