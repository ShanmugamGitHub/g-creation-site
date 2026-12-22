import { useId } from "react";
import { contact, differentiators } from "@/data/content";
import { Reveal } from "@/components/motion/Reveal";
import { ConsultationTriggerButton } from "@/components/ui/ConsultationTriggerButton";
import { Container, EditorialGrid } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function WhyUs() {
  const headingId = useId();

  return (
    <section
      id="studio"
      tabIndex={-1}
      aria-labelledby={headingId}
      className="bg-ivory py-20 lg:py-28"
    >
      <Container>
        <EditorialGrid className="items-start gap-y-12 lg:gap-y-0">
          {/* Left: editorial introduction, founder statement callout, and CTA */}
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              as="h2"
              align="left"
              tone="light"
              titleId={headingId}
              eyebrow="Why G Creation"
              title="Three reasons to work with G Creation."
              titleClassName="max-w-[16ch]"
            />

            <div className="mt-7 border-l-2 border-brand bg-ivory-stone p-6">
              <p className="text-base leading-relaxed text-graphite [text-wrap:pretty]">
                Founder-led direction keeps strategy, creative work and execution
                connected throughout the engagement.
              </p>
              <p className="mt-3 font-mono text-xs font-medium text-muted">
                {contact.name} · {contact.role}
              </p>
            </div>

            <div className="mt-7">
              <ConsultationTriggerButton
                variant="secondary"
                surface="light"
                className="w-full sm:w-auto"
              >
                <span>Discuss Your Project</span>
                <span aria-hidden="true">→</span>
              </ConsultationTriggerButton>
            </div>
          </div>

          {/* Right: 3 editorial hairline differentiator rows */}
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <Reveal delayMs={80}>
              <ol className="divide-y divide-ink/[0.12] border-y border-ink/[0.12]">
                {differentiators.map((item, index) => (
                  <li
                    key={item.key}
                    className="flex flex-col gap-3 py-7 sm:flex-row sm:items-baseline sm:gap-8 sm:py-8"
                  >
                    <span className="shrink-0 font-mono text-xs font-medium tracking-eyebrow text-brand">
                      {formatIndex(index)}
                    </span>
                    <div>
                      <h3 className="type-feature text-ink">{item.title}</h3>
                      <p className="mt-2.5 max-w-[56ch] text-base leading-[1.65] text-graphite [text-wrap:pretty]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </EditorialGrid>
      </Container>
    </section>
  );
}
