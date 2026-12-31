import type { ReactNode } from "react";

export type UiTone =
  | "primary"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "danger"
  | "neutral";

const ICON_TONE_CLASSES: Record<UiTone, string> = {
  primary: "bg-light-primary-container text-light-on-primary-container",
  secondary: "bg-light-secondary-container text-light-on-secondary-container",
  success: "bg-success-container text-on-success-container",
  info: "bg-info-container text-on-info-container",
  warning: "bg-warning-container text-on-warning-container",
  danger: "bg-danger-container text-on-danger-container",
  neutral: "bg-light-surface-container-low text-light-on-surface-variant",
};

const SUBTEXT_TONE_CLASSES: Record<UiTone, string> = {
  primary: "text-light-primary",
  secondary: "text-light-on-surface-variant",
  success: "text-on-success-container",
  info: "text-on-info-container",
  warning: "text-on-warning-container",
  danger: "text-on-danger-container",
  neutral: "text-light-on-surface-variant",
};

interface KpiCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  iconTone?: UiTone;
  subtext?: string;
  subtextTone?: UiTone;
  valueTone?: "default" | "success";
  valueSize?: "lg" | "md";
  footer?: ReactNode;
}

export function KpiCard({
  label,
  value,
  icon,
  iconTone = "primary",
  subtext,
  subtextTone = "neutral",
  valueTone = "default",
  valueSize = "lg",
  footer,
}: KpiCardProps) {
  return (
    <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 shadow-sm flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-body text-label-md text-light-on-surface-variant">
          {label}
        </span>
        <span
          className={`w-9 h-9 rounded-lg inline-flex items-center justify-center shrink-0 ${ICON_TONE_CLASSES[iconTone]}`}
        >
          {icon}
        </span>
      </div>
      <div>
        <p
          className={`font-headline tabular-nums whitespace-nowrap ${
            valueSize === "md" ? "text-headline-md" : "text-headline-lg"
          } ${
            valueTone === "success"
              ? "text-on-success-container"
              : "text-light-on-surface"
          }`}
        >
          {value}
        </p>
        {footer ? (
          <div className="mt-1.5">{footer}</div>
        ) : subtext ? (
          <p
            className={`font-body text-body-sm mt-1 tabular-nums truncate ${SUBTEXT_TONE_CLASSES[subtextTone]}`}
          >
            {subtext}
          </p>
        ) : null}
      </div>
    </article>
  );
}
