import Image from "next/image";
import { brand, contact, footer, navigation } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-surface-subtle">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src="/assets/extracted/g-creation-logo.svg"
              alt={brand.name}
              width={118}
              height={54}
              className="h-9 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate">
              Full-service digital marketing helping brands get found, get
              trusted, and turn attention into customers.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest2 text-ink">
              Sections
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate transition-colors hover:text-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest2 text-ink">
              Direct Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate">
              <li className="font-medium text-ink">
                {contact.name} · Founder
              </li>
              <li>
                <a
                  href={contact.phoneHref}
                  className="font-mono transition-colors hover:text-brand"
                >
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="font-mono transition-colors hover:text-brand"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-ink/10 pt-6 text-xs text-slate-light sm:flex-row sm:items-center">
          <p>{footer.line}</p>
          <p>{footer.confidential}</p>
        </div>
      </div>
    </footer>
  );
}
