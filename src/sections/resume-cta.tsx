import Image from "next/image";
import { Download, ExternalLink, FileText } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/reveal";

const includes = [
  "Professional & additional experience",
  "Products and projects delivered",
  "Skills, certificates & education",
];

export function ResumeCta() {
  return (
    <section id="resume" className="py-10 md:py-14">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-elev p-7 md:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[radial-gradient(closest-side,var(--accent-2-soft),transparent)]"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_auto]">
              <div>
                <p className="eyebrow">Resume</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-fg md:text-4xl">
                  Read the CV right here.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                  Flip through it below — no download needed. Prefer a copy? Grab
                  the PDF, or open it full screen.
                </p>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-muted"
                    >
                      <span
                        aria-hidden
                        className="size-1.5 rounded-full bg-accent-2"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={site.cv.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <ExternalLink className="size-4" />
                    Open full screen
                  </a>
                  <a href={site.cv.file} download className="btn btn-ghost">
                    <Download className="size-4" />
                    Download CV
                  </a>
                  <p className="flex items-center gap-2 font-mono text-xs text-subtle">
                    <FileText className="size-3.5" />
                    Luqman_Hadi_Sudiana_CV_2026_final_v2.pdf
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* CV preview — page images rendered from the PDF (see
            scripts/export-cv-pages.sh). Images keep the preview working on
            mobile browsers, where inline PDF rendering is unreliable. */}
        <div className="mt-8 grid justify-items-center gap-8 lg:grid-cols-2">
          {site.cv.pages.map((page, index) => (
            <Reveal key={page} delay={index * 0.08} className="w-full max-w-xl">
              <figure className="group">
                <a
                  href={site.cv.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open CV page ${index + 1} full screen`}
                  className="block overflow-hidden rounded-2xl border border-line shadow-2xl shadow-black/10 transition-transform duration-300 hover:-translate-y-1 light:shadow-black/5"
                >
                  <Image
                    src={page}
                    alt={`CV page ${index + 1} of ${site.cv.pages.length} — Luqman Hadi Sudiana`}
                    width={1075}
                    height={1521}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="w-full"
                  />
                </a>
                <figcaption className="mt-2 text-center font-mono text-[11px] text-subtle">
                  page {index + 1} / {site.cv.pages.length} — click to open full screen
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
