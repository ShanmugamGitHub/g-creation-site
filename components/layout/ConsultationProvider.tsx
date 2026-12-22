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
import { ConsultationDialog } from "@/components/forms/ConsultationDialog";
import { contact, engagementModels, services } from "@/data/content";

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
  const openerRef = useRef<HTMLElement | null>(null);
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
      const activeEl = document.activeElement;
      openerRef.current =
        activeEl instanceof HTMLElement &&
        activeEl !== document.body &&
        activeEl !== document.documentElement
          ? activeEl
          : null;
      dialog.showModal();
    }
  }, []);

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close("dismiss");
    }
  }, []);

  // Reset returnValue on close, restore opener focus if needed, and provide backdrop dismiss fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const isElementVisible = (el: HTMLElement | null): el is HTMLElement => {
      if (
        !el ||
        !el.isConnected ||
        el === document.body ||
        el === document.documentElement
      ) {
        return false;
      }
      if (el.closest("[hidden], [inert]")) return false;
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") return false;
      return el.getClientRects().length > 0;
    };

    const handleClose = () => {
      dialog.returnValue = "";
      const opener = openerRef.current;
      openerRef.current = null;
      if (isElementVisible(opener)) {
        if (document.activeElement !== opener) {
          opener.focus();
        }
        return;
      }

      const menuButton = document.querySelector<HTMLElement>(
        'header button[aria-controls="site-menu"]'
      );
      if (isElementVisible(menuButton)) {
        menuButton.focus();
        return;
      }

      const topLink = document.querySelector<HTMLElement>('header a[href="#top"]');
      if (isElementVisible(topLink)) {
        topLink.focus();
      }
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

  const handleNameChange = (value: string) => {
    setName(value);
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: undefined }));
    }
  };

  const handleNameBlur = () => {
    if (!name.trim()) {
      setErrors((prev) => ({
        ...prev,
        name: "Please enter your name.",
      }));
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handleEmailBlur = () => {
    if (
      email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      setErrors((prev) => ({
        ...prev,
        email: "Please enter a valid email address.",
      }));
    }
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

    const mailtoUrl = `${contact.emailHref}?subject=${subject}&body=${body}`;
    const mailtoLink = document.createElement("a");
    mailtoLink.href = mailtoUrl;
    mailtoLink.style.display = "none";
    document.body.appendChild(mailtoLink);
    mailtoLink.click();
    mailtoLink.remove();
  };

  const handleCopyBrief = async () => {
    if (!validateFields()) {
      const firstInvalid = !name.trim() ? "brief-name" : "brief-email";
      document.getElementById(firstInvalid)?.focus();
      setStatusMessage("Please fix the highlighted fields before copying.");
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

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;

    const dialog = dialogRef.current;
    if (!dialog?.open) return;

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(
      (element) =>
        element.tabIndex >= 0 &&
        element.getClientRects().length > 0 &&
        window.getComputedStyle(element).visibility !== "hidden"
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <ConsultationContext.Provider value={{ openConsultation }}>
      {children}

      <ConsultationDialog
        dialogRef={dialogRef}
        titleId={titleId}
        statusId={statusId}
        onClose={closeDialog}
        onDialogKeyDown={handleDialogKeyDown}
        onSubmit={handleSubmit}
        onCopyBrief={handleCopyBrief}
        name={name}
        onNameChange={handleNameChange}
        onNameBlur={handleNameBlur}
        email={email}
        onEmailChange={handleEmailChange}
        onEmailBlur={handleEmailBlur}
        business={business}
        onBusinessChange={setBusiness}
        selectedService={selectedService}
        onServiceChange={setSelectedService}
        selectedEngagement={selectedEngagement}
        onEngagementChange={setSelectedEngagement}
        notes={notes}
        onNotesChange={setNotes}
        errors={errors}
        statusMessage={statusMessage}
        copied={copied}
        whatsappUrl={whatsappUrl}
      />
    </ConsultationContext.Provider>
  );
}
