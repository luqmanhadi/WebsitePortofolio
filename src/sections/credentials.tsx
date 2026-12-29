import { Award, Download, GraduationCap, Users } from "lucide-react";
import { certificates, education, leadership } from "@/content/credentials";
import { site } from "@/content/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Credentials() {
  return (
    <section id="credentials" className="py-10 md:py-14">
      <div className="container-x">
        <SectionHeading
          eyebrow="Credentials"
          title="Certificates, education & leadership."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal>
            <div className="card h-full p-7">
              <p className="flex items-center gap-2.5 font-display text-lg font-semibold text-fg">
                <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Award className="size-4" />
                </span>
                Certificates
              </p>
              <ul className="mt-6 space-y-3">
                {certificates.map((certificate) => (
                  <li
                    key={certificate.title}
                    className="rounded-2xl border border-line p-4"
                  >
                    <p className="text-sm font-semibold leading-snug text-fg">
                      {certificate.title}
                    </p>
                    <p className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 text-[13px] text-muted">
                      {certificate.issuer ? <span>{certificate.issuer}</span> : null}
                      <span className="font-mono text-[11px] text-subtle">
                        {certificate.year}
                      </span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="card h-full p-7">
              <p className="flex items-center gap-2.5 font-display text-lg font-semibold text-fg">
                <span className="grid size-9 place-items-center rounded-xl bg-accent-2-soft text-accent-2">
                  <GraduationCap className="size-4" />
                </span>
                Education
              </p>
              <ul className="mt-6 space-y-3">
                {education.map((entry) => (
                  <li
                    key={entry.degree}
                    className="rounded-2xl border border-line p-4"
                  >
                    <p className="text-sm font-semibold leading-snug text-fg">
                      {entry.degree}
                    </p>
                    <p className="mt-1 text-[13px] text-muted">{entry.institution}</p>
                    <p className="mt-0.5 flex flex-wrap items-baseline justify-between gap-x-4">
                      <span className="text-[12px] text-subtle">{entry.note}</span>
                      <span className="font-mono text-[11px] text-subtle">
                        {entry.period}
                      </span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="card h-full p-7">
              <p className="flex items-center gap-2.5 font-display text-lg font-semibold text-fg">
                <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Users className="size-4" />
                </span>
                Leadership
              </p>
              <ul className="mt-6 space-y-3">
                {leadership.map((entry) => (
                  <li
                    key={entry.role}
                    className="rounded-2xl border border-line p-4"
                  >
                    <p className="text-sm font-semibold leading-snug text-fg">
                      {entry.role}
                    </p>
                    <p className="mt-1 text-[13px] text-muted">{entry.org}</p>
                    <p className="mt-0.5 flex flex-wrap items-baseline justify-between gap-x-4">
                      <span className="text-[12px] text-subtle">{entry.note}</span>
                      <span className="font-mono text-[11px] text-subtle">
                        {entry.period}
                      </span>
                    </p>
                  </li>
                ))}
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
            Full details — download my CV
          </a>
        </Reveal>
      </div>
    </section>
  );
}
