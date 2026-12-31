"use client";

import { CircleCheck } from "lucide-react";
import type { ReconcileException } from "../types/cashier.types";

interface CashierReconcileTabProps {
  items: ReconcileException[];
  onResolve: (id: string) => void;
}

export function CashierReconcileTab({
  items,
  onResolve,
}: CashierReconcileTabProps) {
  const pendingCount = items.filter((item) => !item.resolved).length;

  return (
    <section
      aria-label="Đối soát giao dịch"
      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Đối soát giao dịch bất thường (TN-07)
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
            Xử lý giao dịch sai số tiền, tiền về chậm hoặc chưa khớp tự động
          </p>
        </div>

        <span
          className={`px-2.5 py-1 rounded-full font-body text-label-md font-medium tabular-nums ${
            pendingCount > 0
              ? "bg-danger-container text-on-danger-container"
              : "bg-success-container text-on-success-container"
          }`}
        >
          {pendingCount > 0
            ? `${pendingCount} giao dịch cần xử lý`
            : "Đã đối soát toàn bộ"}
        </span>
      </div>

      <div className="divide-y divide-light-outline-variant">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-5 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-mono-md font-semibold text-light-on-surface">
                  {item.invoiceCode} · {item.tableName}
                </span>
                {item.resolved ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-success-container text-on-success-container font-body text-label-sm">
                    <CircleCheck className="w-3.5 h-3.5" />
                    Đã xử lý
                  </span>
                ) : (
                  <span
                    className={`px-2 py-0.5 rounded font-body text-label-sm ${
                      item.badgeTone === "danger"
                        ? "bg-danger-container text-on-danger-container"
                        : "bg-warning-container text-on-warning-container"
                    }`}
                  >
                    {item.badgeLabel}
                  </span>
                )}
              </div>
              <p className="font-body text-body-md text-light-on-surface mt-1">
                {item.resolved ? item.resolvedText : item.description}
              </p>
            </div>

            {!item.resolved ? (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onResolve(item.id)}
                  className={`px-3.5 py-2 rounded-lg font-body text-label-md font-medium hover:opacity-90 transition-opacity cursor-pointer ${
                    item.actionStyle === "primary"
                      ? "bg-light-primary text-light-on-primary"
                      : "bg-success-container text-on-success-container"
                  }`}
                >
                  {item.actionLabel}
                </button>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
