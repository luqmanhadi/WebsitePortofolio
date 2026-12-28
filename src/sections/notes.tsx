import { PenLine } from "lucide-react";
import { notes } from "@/content/notes";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Notes() {
  return (
    <section id="notes" className="py-14 md:py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Notes"
          title="Things I believe about the work."
          description="Short notes on practice and principles — the operating system behind the roles."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {notes.map((note, index) => (
            <Reveal key={note.title} delay={index * 0.06} className="h-full">
              <article className="card card-hover flex h-full flex-col p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <PenLine className="size-4 text-accent" aria-hidden />
                  <span className="chip !px-2.5 !text-[11px]">{note.tag}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-fg">
                  {note.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {note.excerpt}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
