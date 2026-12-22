"use client";

import type { FormEvent, KeyboardEvent, RefObject } from "react";
import { contact, engagementModels, services } from "@/data/content";
import { cx } from "@/lib/utils";

type ConsultationDialogProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  titleId: string;
  statusId: string;
  onClose: () => void;
  onDialogKeyDown: (event: KeyboardEvent<HTMLDialogElement>) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCopyBrief: () => void;
  name: string;
  onNameChange: (value: string) => void;
  onNameBlur: () => void;
  email: string;
  onEmailChange: (value: string) => void;
  onEmailBlur: () => void;
  business: string;
  onBusinessChange: (value: string) => void;
  selectedService: string;
  onServiceChange: (value: string) => void;
  selectedEngagement: string;
  onEngagementChange: (value: string) => void;
  notes: string;
  onNotesChange: (value: string) => void;
  errors: { name?: string; email?: string };
  statusMessage: string;
  copied: boolean;
  whatsappUrl: string;
};

export function ConsultationDialog({
  dialogRef,
  titleId,
  statusId,
  onClose,
  onDialogKeyDown,
  onSubmit,
  onCopyBrief,
  name,
  onNameChange,
  onNameBlur,
  email,
  onEmailChange,
  onEmailBlur,
  business,
  onBusinessChange,
  selectedService,
  onServiceChange,
  selectedEngagement,
  onEngagementChange,
  notes,
  onNotesChange,
  errors,
  statusMessage,
  copied,
  whatsappUrl,
}: ConsultationDialogProps) {
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="consultation-dialog"
      onKeyDown={onDialogKeyDown}
    >
      <div className="flex shrink-0 items-start justify-between gap-4 border-b border-ink/[0.12] bg-ivory-stone px-6 py-5 sm:px-8">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-eyebrow text-brand">
            Direct Founder Consultation
          </p>
          <h2
            id={titleId}
            className="mt-1 font-display text-2xl font-medium text-ink sm:text-[1.75rem]"
          >
            Start your growth plan
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close consultation dialog"
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-border-strong bg-white text-ink transition-colors motion-reduce:transition-none hover:bg-ivory-stone"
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
        onSubmit={onSubmit}
        className="min-h-0 flex-1 space-y-5 overflow-y-auto px-6 py-6 sm:px-8"
      >
        <p className="text-sm leading-relaxed text-muted">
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
              onChange={(e) => onNameChange(e.target.value)}
              onBlur={onNameBlur}
              placeholder="e.g. Aarav Mehta"
              className={cx(
                "field-control min-h-[48px] w-full rounded-control border bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted transition-colors motion-reduce:transition-none",
                errors.name ? "border-error" : "border-border-strong focus:border-brand"
              )}
            />
            {errors.name && (
              <p
                id="brief-name-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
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
              onChange={(e) => onEmailChange(e.target.value)}
              onBlur={onEmailBlur}
              placeholder="you@company.com"
              className={cx(
                "field-control min-h-[48px] w-full rounded-control border bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted transition-colors motion-reduce:transition-none",
                errors.email ? "border-error" : "border-border-strong focus:border-brand"
              )}
            />
            {errors.email && (
              <p
                id="brief-email-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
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
              onChange={(e) => onBusinessChange(e.target.value)}
              placeholder="Company or personal brand"
              className="min-h-[48px] w-full rounded-control border border-border-strong bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted transition-colors motion-reduce:transition-none focus:border-brand"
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
              onChange={(e) => onServiceChange(e.target.value)}
              className="min-h-[48px] w-full rounded-control border border-border-strong bg-white px-3.5 py-2.5 text-base text-ink transition-colors motion-reduce:transition-none focus:border-brand"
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
                    "flex min-h-[48px] cursor-pointer items-start gap-3 rounded-control border px-4 py-3 text-sm transition-colors motion-reduce:transition-none",
                    checked
                      ? "border-brand bg-ivory-stone text-ink"
                      : "border-border-strong bg-white text-graphite hover:border-ink/40"
                  )}
                >
                  <input
                    type="radio"
                    name="engagement"
                    value={model.title}
                    checked={checked}
                    onChange={() => onEngagementChange(model.title)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-brand"
                  />
                  <span className="flex flex-col">
                    <span className="font-medium">{model.title}</span>
                    <span className="mt-0.5 font-mono text-[11px] font-medium uppercase tracking-eyebrow text-muted">
                      {model.badge}
                    </span>
                  </span>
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
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Tell us what you want to achieve in the next 3–6 months..."
            className="w-full rounded-control border border-border-strong bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted transition-colors motion-reduce:transition-none focus:border-brand"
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

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.12] pt-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-control bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors motion-reduce:transition-none hover:bg-brand-hover"
            >
              Continue by Email
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-control border border-border-strong bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors motion-reduce:transition-none hover:bg-ivory-stone"
            >
              Continue on WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={onCopyBrief}
            className="inline-flex min-h-[44px] items-center justify-center rounded-control px-3.5 py-2 text-xs font-semibold text-muted transition-colors motion-reduce:transition-none hover:bg-ivory-stone hover:text-ink"
          >
            {copied ? "Copied Brief" : "Copy Brief"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
