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
    <section id="about" className="py-14 md:py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="About"
          title="The bridge between what the business needs and what the technology can do."
        />
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
            <p>
              I&rsquo;m a product and technology professional with 3–4 years of
              experience across enterprise technology, banking, SaaS, and digital
              platforms — working in the space where ideas become requirements,
              requirements become plans, and plans become delivered products.
            </p>
            <p>
              My work spans product management, IT project coordination, business
              and system analysis, and IT business partnering. The through-line is
              the same everywhere: translate business needs into structured
              requirements, keep timelines and dependencies honest, and support
              integration and delivery that holds up after launch.
            </p>
            <p>
              Lately, a growing part of my focus is AI-assisted workflows — using AI
              for research, analysis, and documentation, and exploring agentic AI
              concepts for multi-step task orchestration.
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
                  <dd className="text-right font-medium text-fg">
                    Product & Project Management
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-subtle">Industries</dt>
                  <dd className="text-right font-medium text-fg">
                    Enterprise · Banking · SaaS
                  </dd>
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
