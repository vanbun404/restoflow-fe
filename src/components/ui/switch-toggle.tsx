"use client";

interface SwitchToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel: string;
  label?: string;
  disabled?: boolean;
}

export function SwitchToggle({
  checked,
  onChange,
  ariaLabel,
  label,
  disabled = false,
}: SwitchToggleProps) {
  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors disabled:opacity-50 ${
          checked ? "bg-light-primary" : "bg-light-surface-container-high"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-light-surface-container-lowest shadow-sm transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
      {label ? (
        <span
          className={`font-body text-body-sm whitespace-nowrap ${
            checked
              ? "text-light-on-surface"
              : "text-light-on-surface-variant"
          }`}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}
