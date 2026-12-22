import Image from "next/image";
import { useId } from "react";
import { contact, differentiators, studioCraft } from "@/data/content";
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
      className="border-b border-ink/[0.12] bg-paper py-20 text-ink lg:py-28"
    >
      <Container>
        <EditorialGrid className="items-start gap-y-12 lg:gap-y-0">
          {/* Left: Studio Craft frame, editorial introduction, founder accountability note */}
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

            <figure className="mt-7 overflow-hidden rounded-media border border-ink/[0.12] bg-stone shadow-overlay">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={studioCraft.src}
                  alt={studioCraft.alt}
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 40px), 440px"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-ink/[0.12] px-4 py-3 font-sans text-xs font-medium text-muted">
                {studioCraft.caption}
              </figcaption>
            </figure>

            <div className="mt-6 border-l-2 border-brand bg-stone p-5">
              <p className="text-base leading-relaxed text-ink [text-wrap:pretty]">
                Founder-led direction keeps strategy, creative work and execution
                connected throughout the engagement.
              </p>
              <p className="mt-2.5 font-sans text-xs font-semibold text-muted">
                {contact.name} · {contact.role}
              </p>
            </div>

            <div className="mt-6">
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
                    className="flex flex-col gap-3 py-7 sm:flex-row sm:items-baseline sm:gap-8 sm:py-9"
                  >
                    <span className="shrink-0 font-mono text-xs font-medium tracking-eyebrow text-brand">
                      {formatIndex(index)}
                    </span>
                    <div>
                      <h3 className="type-feature text-ink">{item.title}</h3>
                      <p className="mt-2.5 max-w-[56ch] text-base leading-[1.65] text-muted [text-wrap:pretty]">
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
