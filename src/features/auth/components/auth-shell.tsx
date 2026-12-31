import type { ReactNode } from "react";
import { RestoFlowLogo } from "@/components/ui";

interface AuthShellProps {
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  belowCard?: ReactNode;
}

export function AuthShell({
  subtitle,
  children,
  footer,
  belowCard,
}: AuthShellProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-light-background">
      {/* Brand Header */}
      <div className="flex items-center gap-3 mb-6">
        <RestoFlowLogo size={44} className="shadow-sm rounded-xl" />
        <div>
          <span className="font-headline text-headline-md text-light-on-surface block leading-tight">
            RestoFlow
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            {subtitle}
          </span>
        </div>
      </div>

      {/* Centered Card */}
      <main className="w-full max-w-[440px] bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-8 shadow-sm flex flex-col gap-5">
        {children}
      </main>

      {belowCard ? (
        <div className="w-full max-w-[440px] mt-4">{belowCard}</div>
      ) : null}

      {footer ? (
        <footer className="mt-6 text-center font-body text-body-sm text-light-on-surface-variant">
          {footer}
        </footer>
      ) : null}
    </div>
  );
}
