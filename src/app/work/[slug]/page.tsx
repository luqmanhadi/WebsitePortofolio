import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Lock, MessageCircle } from "lucide-react";
import { waLink } from "@/content/site";
import {
  getRelatedWork,
  getWorkBySlug,
  workItems,
  workKindLabels,
} from "@/content/work";
import { Reveal } from "@/components/reveal";
import { Avatar } from "@/components/avatar";

export function generateStaticParams() {
  return workItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getWorkBySlug(slug);
  if (!item) return { title: "Not found" };
  return {
    title: item.title,
    description: item.summary,
    openGraph: {
      title: `${item.title} — ${workKindLabels[item.kind]}`,
      description: item.summary,
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getWorkBySlug(slug);
  if (!item) notFound();

  const related = getRelatedWork(item);

  return (
    <article className="pt-32 pb-24 md:pt-40">
      <div className="container-x max-w-4xl">
        <Reveal>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="size-4" />
            Back to all work
          </Link>
        </Reveal>

        <Reveal delay={0.05} className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="chip !border-accent/50 !bg-accent-soft !text-accent">
              {workKindLabels[item.kind]}
            </span>
            {item.confidential ? (
              <span className="chip">
                <Lock className="size-3" />
                Confidential — summarized
              </span>
            ) : null}
          </div>
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-fg md:text-5xl">
            {item.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            {item.summary}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <dl className="card grid gap-5 p-6 sm:grid-cols-3 md:p-7">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                My role
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-fg">{item.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                Context
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-fg">{item.context}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                Focus areas
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5">
                {item.focus.map((tag) => (
                  <span key={tag} className="chip !px-2.5 !text-[11px]">
                    {tag}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.12} className="mt-12">
          <h2 className="font-display text-xl font-semibold text-fg">Overview</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
            {item.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.14} className="mt-12">
          <h2 className="font-display text-xl font-semibold text-fg">
            What the work involved
          </h2>
          <ul className="mt-5 space-y-3">
            {item.highlights.map((highlight) => (
              <li
                key={highlight.slice(0, 32)}
                className="flex gap-3.5 rounded-2xl border border-line bg-elev p-4 text-sm leading-relaxed text-muted"
              >
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {highlight}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.16} className="mt-14">
          <div className="flex flex-col items-start gap-6 rounded-3xl border border-line bg-elev p-8 sm:flex-row sm:items-center md:p-10">
            <Avatar size={96} interactive />
            <div className="flex-1">
              <p className="font-display text-lg font-semibold text-fg">
                Curious about the details?
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Client names and sensitive specifics stay confidential, but I&rsquo;m
                happy to walk through the work in a conversation.
              </p>
            </div>
            <a
              href={waLink(`Hi Luqman, I'd like to ask about ${item.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp shrink-0"
            >
              <MessageCircle className="size-4" />
              Discuss on WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.18} className="mt-16">
          <h2 className="font-display text-xl font-semibold text-fg">Continue reading</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((relatedItem) => (
              <Link
                key={relatedItem.slug}
                href={`/work/${relatedItem.slug}`}
                className="card card-hover group p-6"
              >
                <span
                  className={
                    relatedItem.kind === "product"
                      ? "chip !border-accent/50 !bg-accent-soft !text-accent"
                      : "chip !border-accent-2/50 !bg-accent-2-soft !text-accent-2"
                  }
                >
                  {workKindLabels[relatedItem.kind]}
                </span>
                <p className="mt-3 flex items-center justify-between gap-3 font-display font-semibold text-fg">
                  {relatedItem.title}
                  <ArrowUpRight className="size-4 shrink-0 text-subtle transition-colors group-hover:text-accent" />
                </p>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted">
                  {relatedItem.summary}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
