"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { contact, engagementModels, services } from "@/data/content";
import { cx } from "@/lib/utils";

type OpenOptions = {
  service?: string;
  engagement?: string;
};

type ConsultationContextValue = {
  openConsultation: (options?: OpenOptions) => void;
};

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

export function useConsultation() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    throw new Error("useConsultation must be used inside ConsultationProvider");
  }
  return ctx;
}

export function ConsultationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const statusId = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [selectedService, setSelectedService] = useState<string>(
    services[0].title
  );
  const [selectedEngagement, setSelectedEngagement] = useState<string>(
    engagementModels[0].title
  );
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [statusMessage, setStatusMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const openConsultation = useCallback((options?: OpenOptions) => {
    if (options?.service) {
      setSelectedService(options.service);
    }
    if (options?.engagement) {
      setSelectedEngagement(options.engagement);
    }
    setStatusMessage("");
    setCopied(false);
    setErrors({});
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close("dismiss");
    }
  }, []);

  // Reset returnValue on close and provide backdrop light-dismiss fallback when closedby is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
    };
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleClose);
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close("backdrop");
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const buildBriefText = () => {
    return [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      business.trim() ? `Brand / Company: ${business.trim()}` : null,
      `Primary Service: ${selectedService}`,
      `Engagement Model: ${selectedEngagement}`,
      notes.trim() ? `Project Goals: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const validateFields = () => {
    const nextErrors: { name?: string; email?: string } = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateFields()) {
      const firstInvalid = !name.trim() ? "brief-name" : "brief-email";
      document.getElementById(firstInvalid)?.focus();
      setStatusMessage("Please fix the highlighted fields before continuing.");
      return;
    }

    const subject = encodeURIComponent(
      `Growth Plan Inquiry — ${business.trim() || name.trim()} (${selectedService})`
    );
    const body = encodeURIComponent(
      `Hi Gopi,\n\nI'd like to discuss a growth plan with G Creation.\n\n${buildBriefText()}\n`
    );
    setStatusMessage(
      "Opening your email client with the prepared inquiry brief. You can also copy the brief or message on WhatsApp below."
    );
    window.location.href = `${contact.emailHref}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    if (!validateFields()) {
      const firstInvalid = !name.trim() ? "brief-name" : "brief-email";
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setStatusMessage("Inquiry summary copied to your clipboard.");
    } catch {
      setStatusMessage("Unable to copy automatically — please use Email or WhatsApp.");
    }
  };

  const whatsappUrl = (() => {
    const text = encodeURIComponent(
      `Hi Gopi, I'd like to discuss a growth plan with G Creation.\n\n${buildBriefText()}`
    );
    return `${contact.whatsappHref}?text=${text}`;
  })();

  return (
    <ConsultationContext.Provider value={{ openConsultation }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="consultation-dialog"
      >
        <div className="flex items-start justify-between gap-4 border-b border-ink/10 bg-surface-subtle px-6 py-5 sm:px-8">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-widest2 text-brand">
              Direct Founder Consultation
            </p>
            <h1
              id={titleId}
              className="mt-1 font-display text-2xl font-medium text-ink sm:text-[1.75rem]"
            >
              Start your growth plan
            </h1>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close consultation dialog"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:bg-surface-tint"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="space-y-5 overflow-y-auto px-6 py-6 sm:px-8"
        >
          <p className="text-sm leading-relaxed text-slate">
            Share a quick overview of your brand and goals. Your brief routes
            directly to{" "}
            <span className="font-semibold text-ink">{contact.name}</span>{" "}
            ({contact.role}).
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="brief-name"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Your name <span aria-hidden="true" className="text-brand">*</span>
              </label>
              <input
                id="brief-name"
                name="name"
                type="text"
                required
                autoFocus
                autoComplete="name"
                value={name}
                aria-invalid={errors.name ? "true" : undefined}
                aria-describedby={errors.name ? "brief-name-error" : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                onBlur={() => {
                  if (!name.trim()) {
                    setErrors((prev) => ({
                      ...prev,
                      name: "Please enter your name.",
                    }));
                  }
                }}
                placeholder="e.g. Aarav Mehta"
                className={cx(
                  "field-control min-h-[48px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-slate-light/70 transition-colors",
                  errors.name ? "border-red-600" : "border-ink/20 focus:border-brand"
                )}
              />
              {errors.name && (
                <p
                  id="brief-name-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <span aria-hidden="true">!</span>
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="brief-email"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Email address <span aria-hidden="true" className="text-brand">*</span>
              </label>
              <input
                id="brief-email"
                name="email"
                type="email"
                inputMode="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                aria-invalid={errors.email ? "true" : undefined}
                aria-describedby={errors.email ? "brief-email-error" : undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                onBlur={() => {
                  if (
                    email.trim() &&
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
                  ) {
                    setErrors((prev) => ({
                      ...prev,
                      email: "Please enter a valid email address.",
                    }));
                  }
                }}
                placeholder="you@company.com"
                className={cx(
                  "field-control min-h-[48px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-slate-light/70 transition-colors",
                  errors.email ? "border-red-600" : "border-ink/20 focus:border-brand"
                )}
              />
              {errors.email && (
                <p
                  id="brief-email-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <span aria-hidden="true">!</span>
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="brief-business"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Brand or company
              </label>
              <input
                id="brief-business"
                name="organization"
                type="text"
                autoComplete="organization"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
                placeholder="Company or personal brand"
                className="min-h-[48px] w-full rounded-xl border border-ink/20 bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-slate-light/70 focus:border-brand"
              />
            </div>

            <div>
              <label
                htmlFor="brief-service"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Primary focus
              </label>
              <select
                id="brief-service"
                name="service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-ink/20 bg-white px-3.5 py-2.5 text-base text-ink focus:border-brand"
              >
                {services.map((svc) => (
                  <option key={svc.id} value={svc.title}>
                    {svc.title}
                  </option>
                ))}
                <option value="Full-Service Integrated Growth">
                  Full-Service Integrated Growth
                </option>
              </select>
            </div>
          </div>

          <fieldset>
            <legend className="mb-2 block text-sm font-semibold text-ink">
              Engagement model
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {engagementModels.map((model) => {
                const checked = selectedEngagement === model.title;
                return (
                  <label
                    key={model.id}
                    className={cx(
                      "flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors",
                      checked
                        ? "border-brand bg-surface-tint/70 text-ink"
                        : "border-ink/15 bg-white text-slate hover:border-ink/30"
                    )}
                  >
                    <input
                      type="radio"
                      name="engagement"
                      value={model.title}
                      checked={checked}
                      onChange={() => setSelectedEngagement(model.title)}
                      className="h-4 w-4 accent-brand"
                    />
                    <span>{model.title}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="brief-notes"
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Goals or campaign timeline
            </label>
            <textarea
              id="brief-notes"
              name="notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell us what you want to achieve in the next 3–6 months..."
              className="w-full rounded-xl border border-ink/20 bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-slate-light/70 focus:border-brand"
            />
          </div>

          <div
            id={statusId}
            role="status"
            aria-live="polite"
            className={cx(
              "text-xs font-medium",
              statusMessage ? "text-brand" : "sr-only"
            )}
          >
            {statusMessage}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600"
              >
                Send via Email
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-ink/20 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-tint"
              >
                WhatsApp Gopi
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl px-3.5 py-2 text-xs font-semibold text-slate transition-colors hover:bg-surface-tint hover:text-ink"
            >
              {copied ? "Copied brief" : "Copy brief"}
            </button>
          </div>
        </form>
      </dialog>
    </ConsultationContext.Provider>
  );
}
