import Image from "next/image";
import { useId } from "react";
import { contact } from "@/data/content";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { ConsultationTriggerButton } from "@/components/ui/ConsultationTriggerButton";
import { Container, EditorialGrid } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FinalCTA() {
  const headingId = useId();

  return (
    <section
      id="contact"
      tabIndex={-1}
      data-surface="dark"
      aria-labelledby={headingId}
      className="relative overflow-hidden bg-ink py-20 text-white lg:py-28"
    >
      <Image
        src="/images/cta-waves.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/75 to-ink/95 lg:bg-gradient-to-r lg:from-ink/95 lg:via-ink/75 lg:to-ink/95"
      />

      <Container className="relative">
        <EditorialGrid className="items-center gap-y-10 lg:gap-y-0">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <SectionHeading
              as="h2"
              align="left"
              tone="dark"
              titleId={headingId}
              eyebrow="Start a conversation"
              title={contact.heading}
              description={contact.subheading}
              descriptionClassName="max-w-[52ch]"
            />

            <p className="mt-4 max-w-[52ch] border-l-2 border-electric-light/50 pl-3.5 text-sm leading-relaxed text-muted-dark [text-wrap:pretty]">
              Choose a long-term partnership or a focused short-term project in
              the consultation brief.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <ConsultationTriggerButton
                variant="primary"
                surface="inverted"
                className="w-full sm:w-auto"
              >
                <span>Discuss Your Project</span>
                <span aria-hidden="true">→</span>
              </ConsultationTriggerButton>

              <Button
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                surface="dark"
                className="w-full sm:w-auto"
              >
                Continue on WhatsApp
              </Button>
            </div>
          </div>

          <div className="col-span-4 border-t border-silver/15 pt-8 md:col-span-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <Reveal className="space-y-5">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-eyebrow text-electric-light">
                  Direct Contact
                </p>
                <p className="mt-1.5 font-display text-2xl font-medium text-white">
                  {contact.name}
                </p>
                <p className="mt-0.5 text-sm text-muted-dark">{contact.role}</p>
              </div>

              <div className="space-y-3 pt-1">
                <a
                  href={contact.phoneHref}
                  className="flex min-h-[48px] items-center justify-between gap-3 rounded-control border border-silver/45 bg-ink-elevated/80 px-4 py-3 text-sm font-medium text-white transition-colors motion-reduce:transition-none hover:border-electric-light/80 hover:bg-ink-elevated"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <PhoneIcon />
                    <span className="truncate font-mono font-medium">
                      {contact.phone}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-xs font-medium text-electric-light">
                    Call →
                  </span>
                </a>

                <a
                  href={contact.emailHref}
                  className="flex min-h-[48px] items-center justify-between gap-3 rounded-control border border-silver/45 bg-ink-elevated/80 px-4 py-3 text-sm font-medium text-white transition-colors motion-reduce:transition-none hover:border-electric-light/80 hover:bg-ink-elevated"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <MailIcon />
                    <span className="truncate font-mono font-medium">
                      {contact.email}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-xs font-medium text-electric-light">
                    Email →
                  </span>
                </a>
              </div>
            </Reveal>
          </div>
        </EditorialGrid>
      </Container>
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
      className="shrink-0 text-electric-light"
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
      className="shrink-0 text-electric-light"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
