import { Award, Download, GraduationCap } from "lucide-react";
import { certificates, education } from "@/content/credentials";
import { site } from "@/content/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

function EmptyCard({ icon, title, hint }: { icon: React.ReactNode; title: string; hint: string }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-dashed border-line-strong p-5">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-soft text-subtle">
        {icon}
      </span>
      <div>
        <p className="text-sm font-semibold text-fg">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">{hint}</p>
      </div>
    </div>
  );
}

export function Credentials() {
  return (
    <section id="credentials" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Credentials"
          title="Certificates & education."
          description="The verified, current list lives in my CV."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="card h-full p-7">
              <p className="flex items-center gap-2.5 font-display text-lg font-semibold text-fg">
                <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Award className="size-4" />
                </span>
                Certificates
              </p>
              <ul className="mt-6 space-y-3">
                {certificates.length === 0 ? (
                  <EmptyCard
                    icon={<Award className="size-4" />}
                    title="Certificate list maintained in CV"
                    hint="Certifications and credentials are documented in my downloadable CV."
                  />
                ) : (
                  certificates.map((certificate) => (
                    <li
                      key={certificate.title}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-line p-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-fg">{certificate.title}</p>
                        <p className="mt-0.5 text-sm text-muted">{certificate.issuer}</p>
                      </div>
                      <span className="font-mono text-xs text-subtle">
                        {certificate.year}
                      </span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card h-full p-7">
              <p className="flex items-center gap-2.5 font-display text-lg font-semibold text-fg">
                <span className="grid size-9 place-items-center rounded-xl bg-accent-2-soft text-accent-2">
                  <GraduationCap className="size-4" />
                </span>
                Education
              </p>
              <ul className="mt-6 space-y-3">
                {education.length === 0 ? (
                  <EmptyCard
                    icon={<GraduationCap className="size-4" />}
                    title="Education history in CV"
                    hint="Degrees and academic background are documented in my downloadable CV."
                  />
                ) : (
                  education.map((entry) => (
                    <li
                      key={entry.degree}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-line p-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-fg">{entry.degree}</p>
                        <p className="mt-0.5 text-sm text-muted">{entry.institution}</p>
                      </div>
                      <span className="font-mono text-xs text-subtle">{entry.period}</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-6">
          <a
            href={site.cv.file}
            download
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-fg"
          >
            <Download className="size-4" />
            Get the full picture — download my CV
          </a>
        </Reveal>
      </div>
    </section>
  );
}
