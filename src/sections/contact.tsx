"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail, MessageCircle } from "lucide-react";
import { site, waLink } from "@/content/site";
import { Avatar } from "@/components/avatar";
import { Reveal } from "@/components/reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context) — no-op.
    }
  }

  return (
    <section id="contact" className="py-10 md:py-14">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-elev">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_20rem_at_80%_-20%,var(--accent-soft),transparent),radial-gradient(30rem_18rem_at_0%_120%,var(--accent-2-soft),transparent)]"
            />
            <div className="relative grid gap-10 p-8 md:p-12 lg:grid-cols-[1.4fr_auto] lg:items-center">
              <div>
                <p className="eyebrow">Contact</p>
                <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight text-fg md:text-5xl">
                  Got a product problem? <span className="text-gradient">Let&rsquo;s talk.</span>
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
                  Product &amp; project work, delivery support, or a second opinion on
                  scope — the fastest way to reach me is WhatsApp. Email and
                  LinkedIn work too.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={waLink(
                      "Hi Luqman, I came across your portfolio and would like to connect.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    <MessageCircle className="size-4" />
                    Chat on WhatsApp
                  </a>
                  <a href={`mailto:${site.email}`} className="btn btn-ghost">
                    <Mail className="size-4" />
                    Email
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="btn btn-ghost font-mono !text-[13px]"
                    aria-live="polite"
                  >
                    {copied ? (
                      <>
                        <Check className="size-4 text-accent-2" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-4" />
                        {site.email}
                      </>
                    )}
                  </button>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    <ArrowUpRight className="size-4" />
                    LinkedIn
                  </a>
                  <a href={site.cv.file} download className="btn btn-ghost">
                    <Download className="size-4" />
                    CV
                  </a>
                </div>
              </div>

              <div className="justify-self-center lg:justify-self-end">
                <Avatar size={170} interactive />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
