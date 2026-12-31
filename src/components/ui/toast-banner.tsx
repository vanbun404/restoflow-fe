"use client";

import { AlertTriangle, CheckCircle2, Info } from "lucide-react";

interface ToastBannerProps {
  message: string | null;
  tone?: "success" | "info" | "warning";
}

export function ToastBanner({ message, tone = "success" }: ToastBannerProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-on-surface text-light-surface-container-lowest font-body text-body-sm shadow-lg whitespace-nowrap"
    >
      {tone === "success" ? (
        <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
      ) : tone === "warning" ? (
        <AlertTriangle className="w-4 h-4 text-warning shrink-0" />
      ) : (
        <Info className="w-4 h-4 text-info shrink-0" />
      )}
      <span>{message}</span>
    </div>
  );
}
