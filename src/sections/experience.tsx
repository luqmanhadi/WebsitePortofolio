import { Briefcase } from "lucide-react";
import { experience } from "@/content/experience";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience"
          title="Professional roles."
          description="Full-time positions across enterprise technology, banking, and SaaS. Freelance and project-based engagements live in the section below."
        />

        <div className="relative mx-auto max-w-3xl">
          <div
            aria-hidden
            className="absolute left-[13px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-line to-transparent"
          />
          <ol className="space-y-8">
            {experience.map((entry, index) => (
              <li key={`${entry.role}-${index}`} className="relative pl-12">
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 top-1 grid size-7 place-items-center rounded-full border",
                    entry.current
                      ? "border-accent/50 bg-accent-soft text-accent"
                      : "border-line bg-elev text-subtle",
                  )}
                >
                  <Briefcase className="size-3.5" />
                </span>
                <Reveal delay={index * 0.06}>
                  <div className="card card-hover p-6 md:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className="font-display text-lg font-semibold text-fg">
                        {entry.role}
                      </h3>
                      <span className="font-mono text-xs text-subtle">{entry.period}</span>
                    </div>
                    <p
                      className={cn(
                        "mt-1 text-sm font-medium",
                        entry.current ? "text-accent" : "text-muted",
                      )}
                    >
                      {entry.org}
                      {entry.current ? (
                        <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-accent-2">
                          <span className="size-1.5 rounded-full bg-accent-2" />
                          current
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {entry.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
          <a
            href="#additional-experience"
            className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-line-strong px-5 py-4 text-sm font-medium text-muted transition-colors hover:border-accent/60 hover:text-fg"
          >
            <Briefcase className="size-4" />
            Freelance & project-based engagements — see additional experience
          </a>
        </Reveal>
      </div>
    </section>
  );
}
