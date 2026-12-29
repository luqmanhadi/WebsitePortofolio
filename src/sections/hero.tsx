import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { site, waLink } from "@/content/site";
import { Avatar } from "@/components/avatar";
import { Reveal } from "@/components/reveal";

const focusChips = [
  "Product Management",
  "Project Delivery",
  "Business & System Analysis",
  "AI-assisted Workflows",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(48rem_30rem_at_60%_20%,black,transparent)] opacity-60"
      />
      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_auto]">
          <div>
            <Reveal>
              <p className="chip border-accent-2/40 !text-accent-2">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-2 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent-2" />
                </span>
                {site.availability}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="eyebrow mt-7">{site.name}</p>
              <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-fg sm:text-5xl md:text-6xl">
                Connecting business, technology <span className="text-gradient">&amp; execution.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                I&rsquo;m Luqman Hadi Sudiana — a product &amp; project management
                professional with 3–4 years across enterprise technology, banking,
                SaaS, and digital platforms. I turn business needs into structured
                requirements and coordinated delivery.
              </p>
            </Reveal>

            <Reveal delay={0.24} className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn btn-primary">
                View selected work
                <ArrowRight className="size-4" />
              </a>
              <a
                href={waLink(
                  "Hi Luqman, I came across your portfolio and would like to connect.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost !text-[#1ebe5d]"
              >
                <MessageCircle className="size-4" />
                WhatsApp
              </a>
              <a href={site.cv.file} download className="btn btn-ghost">
                Download CV
              </a>
              <a
                href="#contact"
                className="px-2 text-sm font-medium text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg"
              >
                Get in touch
              </a>
            </Reveal>

            <Reveal delay={0.32} className="mt-10 flex flex-wrap items-center gap-2">
              <span className="chip">
                <MapPin className="size-3" />
                {site.location}
              </span>
              {focusChips.map((chip) => (
                <span key={chip} className="chip hidden sm:inline-flex">
                  {chip}
                </span>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.2} className="justify-self-center lg:justify-self-end">
            <div className="relative">
              <Avatar size={230} preload interactive className="mx-auto" />
              <span
                aria-hidden
                className="absolute -right-2 top-6 hidden rotate-6 rounded-xl border border-line bg-elev px-3 py-1.5 font-mono text-[11px] text-subtle shadow-lg md:block"
              >
                hi, that&rsquo;s me →
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
