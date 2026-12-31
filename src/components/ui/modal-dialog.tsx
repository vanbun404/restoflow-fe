"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

const MAX_WIDTH_CLASSES = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
} as const;

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  maxWidth?: keyof typeof MAX_WIDTH_CLASSES;
  children: ReactNode;
}

export function ModalDialog({
  open,
  onClose,
  title,
  maxWidth = "lg",
  children,
}: ModalDialogProps) {
  useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/40"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-lg w-full max-h-[90vh] overflow-y-auto ${MAX_WIDTH_CLASSES[maxWidth]}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-3">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="p-1.5 rounded-lg text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
