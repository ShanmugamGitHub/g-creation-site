"use client";

import { useConsultation } from "@/components/layout/ConsultationProvider";
import { Button, type ButtonSize, type ButtonSurface, type ButtonVariant } from "@/components/ui/Button";

type ConsultationOptions = {
  service?: string;
  engagement?: string;
};

export function ConsultationTriggerButton({
  consultationOptions,
  variant = "primary",
  surface = "dark",
  size = "md",
  className,
  children,
}: {
  consultationOptions?: ConsultationOptions;
  variant?: Exclude<ButtonVariant, "icon">;
  surface?: ButtonSurface;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}) {
  const { openConsultation } = useConsultation();

  return (
    <Button
      type="button"
      variant={variant}
      surface={surface}
      size={size}
      className={className}
      onClick={() => openConsultation(consultationOptions)}
    >
      {children}
    </Button>
  );
}
