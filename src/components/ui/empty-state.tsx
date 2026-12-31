import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="p-10 text-center flex flex-col items-center">
      <div className="text-light-outline mb-2">{icon}</div>
      <p className="font-headline text-title-lg text-light-on-surface">
        {title}
      </p>
      {description ? (
        <p className="font-body text-body-sm text-light-on-surface-variant mt-1 max-w-md">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
