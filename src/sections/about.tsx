import { Compass } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const principles = [
  "Start from the business problem, not the solution",
  "Write it down — clearly, in one shared place",
  "Small scopes, real feedback, honest timelines",
  "Ship, then sharpen",
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="About"
          title="The bridge between what the business needs and what the technology can do."
        />
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
            <p>
              I work at the intersection of business and technology — the space where
              ideas are translated into requirements, requirements into plans, and
              plans into delivered products. My role is to make that chain as short
              and as clear as possible.
            </p>
            <p>
              My work spans product management, IT project delivery, business and
              system analysis, and IT business partnering. Across all of it, the
              through-line is the same: understand the problem precisely, scope it
              honestly, and coordinate delivery that holds up after launch — not just
              on the demo day.
            </p>
            <p>
              Lately, a growing part of my focus is AI-enabled products: finding the
              use cases where AI genuinely helps, scoping features around what it can
              reliably do, and keeping humans in the loop where it matters.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card h-full p-6 md:p-7">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent">
                <Compass className="size-4" />
                How I work
              </p>
              <ul className="mt-5 space-y-4">
                {principles.map((principle, index) => (
                  <li key={principle} className="flex gap-3.5 text-sm leading-relaxed text-muted">
                    <span className="mt-0.5 font-mono text-xs text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {principle}
                  </li>
                ))}
              </ul>
              <div className="hairline my-6" />
              <dl className="grid gap-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-subtle">Role</dt>
                  <dd className="text-right font-medium text-fg">{site.role}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-subtle">Based in</dt>
                  <dd className="text-right font-medium text-fg">{site.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-subtle">Status</dt>
                  <dd className="text-right font-medium text-accent-2">
                    {site.availability}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
