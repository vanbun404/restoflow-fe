import type { ReactNode } from "react";
import type { UiTone } from "./kpi-card";

const BADGE_CLASSES: Record<UiTone, { wrap: string; dot: string }> = {
  primary: {
    wrap: "bg-light-primary-container text-light-on-primary-container",
    dot: "bg-light-primary",
  },
  secondary: {
    wrap: "bg-light-secondary-container text-light-on-secondary-container",
    dot: "bg-light-secondary",
  },
  success: {
    wrap: "bg-success-container text-on-success-container",
    dot: "bg-success",
  },
  info: {
    wrap: "bg-info-container text-on-info-container",
    dot: "bg-info",
  },
  warning: {
    wrap: "bg-warning-container text-on-warning-container",
    dot: "bg-warning",
  },
  danger: {
    wrap: "bg-danger-container text-on-danger-container",
    dot: "bg-danger",
  },
  neutral: {
    wrap: "bg-light-surface-container-low text-light-on-surface",
    dot: "bg-light-outline",
  },
};

interface StatusBadgeProps {
  tone?: UiTone;
  dot?: boolean;
  children: ReactNode;
  className?: string;
}

export function StatusBadge({
  tone = "neutral",
  dot = false,
  children,
  className = "",
}: StatusBadgeProps) {
  const styles = BADGE_CLASSES[tone];
  return (
    <span
      role="status"
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-body text-label-sm whitespace-nowrap ${styles.wrap} ${className}`}
    >
      {dot ? (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${styles.dot}`}
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}
