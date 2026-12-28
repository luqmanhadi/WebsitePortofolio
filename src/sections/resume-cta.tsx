import { Check, Download, FileText } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/reveal";

const includes = [
  "Professional & freelance experience",
  "Products and projects delivered",
  "Expertise and capabilities",
  "Certificates and education",
];

export function ResumeCta() {
  return (
    <section id="resume" className="py-20 md:py-28">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-elev p-8 md:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[radial-gradient(closest-side,var(--accent-2-soft),transparent)]"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.3fr_auto]">
              <div>
                <p className="eyebrow">Resume</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-fg md:text-4xl">
                  One document, everything that matters.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                  My CV is a concise, current snapshot — roles, engagements,
                  capabilities, and credentials. No noise.
                </p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted">
                      <Check className="size-3.5 shrink-0 text-accent-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <a href={site.cv.file} download className="btn btn-primary !px-6 !py-3.5">
                  <Download className="size-4" />
                  {site.cv.label} (PDF)
                </a>
                <p className="flex items-center gap-2 font-mono text-xs text-subtle">
                  <FileText className="size-3.5" />
                  Luqman_Hadi_Sudiana_CV_2026.pdf
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
