"use client";

import Image from "next/image";
import { contact } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { useConsultation } from "@/components/layout/ConsultationProvider";

export function FinalCTA() {
  const { openConsultation } = useConsultation();

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="mx-auto max-w-6xl px-6 py-20 md:py-24"
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-ink-950 px-7 py-12 text-white shadow-glow sm:px-12 sm:py-16">
          <Image
            src="/images/cta-waves.jpg"
            alt=""
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/70 to-ink-950/85"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest2 text-brand-400">
                Start a conversation
              </p>
              <h2
                className="mt-3 font-display font-medium leading-tight [text-wrap:balance]"
                style={{ fontSize: "clamp(1.85rem, 1.2rem + 2.2vw, 2.85rem)" }}
              >
                {contact.heading}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 [text-wrap:pretty]">
                {contact.subheading}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openConsultation()}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-surface-tint"
                >
                  <span>Build Your Growth Brief</span>
                  <span aria-hidden="true">→</span>
                </button>

                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.08] px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="space-y-4 border-t border-white/15 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest2 text-brand-400">
                  Direct Contact
                </p>
                <p className="mt-1 font-display text-2xl text-white">
                  {contact.name}
                </p>
                <p className="text-xs text-white/70">{contact.role}</p>
              </div>

              <div className="space-y-2.5 pt-2">
                <a
                  href={contact.phoneHref}
                  className="flex min-h-[48px] items-center justify-between gap-3 rounded-xl border border-white/15 bg-ink-950/60 px-4 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-brand-400/60 hover:bg-ink-900"
                >
                  <span className="flex items-center gap-3">
                    <PhoneIcon />
                    <span className="font-mono">{contact.phone}</span>
                  </span>
                  <span className="text-xs text-brand-400">Call →</span>
                </a>

                <a
                  href={contact.emailHref}
                  className="flex min-h-[48px] items-center justify-between gap-3 rounded-xl border border-white/15 bg-ink-950/60 px-4 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-brand-400/60 hover:bg-ink-900"
                >
                  <span className="flex items-center gap-3 truncate">
                    <MailIcon />
                    <span className="truncate font-mono">{contact.email}</span>
                  </span>
                  <span className="shrink-0 text-xs text-brand-400">Email →</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="shrink-0 text-brand-400"
      aria-hidden="true"
    >
      <path
        d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1l-2.2 2.2z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="shrink-0 text-brand-400"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
