import Image from "next/image";
import { brand, contact, footer, navigation } from "@/data/content";
import { Container, EditorialGrid } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-ink/[0.12] bg-stone text-ink">
      <Container className="py-12 md:py-16">
        <EditorialGrid className="gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Image
              src="/assets/extracted/g-creation-logo.svg"
              alt={brand.name}
              width={118}
              height={54}
              className="h-9 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Full-service digital marketing helping brands get found, get
              trusted, and turn attention into customers.
            </p>
          </div>

          <div className="col-span-4 md:col-span-4 lg:col-span-3">
            <p className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-ink">
              Sections
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-1 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center px-1.5 text-muted transition-colors motion-reduce:transition-none hover:text-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-4 md:col-span-4 lg:col-span-4">
            <p className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-ink">
              Direct Contact
            </p>
            <ul className="mt-4 flex flex-wrap items-center gap-x-4 text-sm text-muted">
              <li className="w-full font-medium text-ink">
                {contact.name} · Founder
              </li>
              <li>
                <a
                  href={contact.phoneHref}
                  className="inline-flex min-h-[44px] items-center font-mono font-medium text-muted transition-colors motion-reduce:transition-none hover:text-brand"
                >
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="inline-flex min-h-[44px] items-center font-mono font-medium text-muted transition-colors motion-reduce:transition-none hover:text-brand"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </EditorialGrid>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-ink/[0.12] pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>{footer.line}</p>
        </div>
      </Container>
    </footer>
  );
}
