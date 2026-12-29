"use client";

interface AuthToastProps {
  message: string | null;
}

export function AuthToast({ message }: AuthToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-light-on-surface text-light-surface-container-lowest font-body text-body-sm shadow-lg whitespace-nowrap"
    >
      {message}
    </div>
  );
}
