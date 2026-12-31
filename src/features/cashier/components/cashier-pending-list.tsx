"use client";

import { Receipt } from "lucide-react";
import { EmptyState } from "@/components/ui";
import { formatVnd } from "@/utils/format";
import {
  PAYMENT_FILTER_OPTIONS,
  PAYMENT_METHOD_LABELS,
} from "../constants/cashier.constants";
import type {
  CashierShiftSummary,
  PaymentMethodFilter,
  PendingInvoice,
} from "../types/cashier.types";

interface CashierPendingListProps {
  shift: CashierShiftSummary;
  pendingCount: number;
  invoices: PendingInvoice[];
  methodFilter: PaymentMethodFilter;
  selectedInvoiceId: string | null;
  onChangeFilter: (filter: PaymentMethodFilter) => void;
  onSelectInvoice: (id: string) => void;
}

const METHOD_BADGE_CLASSES = {
  cash: "bg-warning-container text-on-warning-container",
  qr_verified: "bg-success-container text-on-success-container",
  qr_pending: "bg-info-container text-on-info-container",
} as const;

export function CashierPendingList({
  shift,
  pendingCount,
  invoices,
  methodFilter,
  selectedInvoiceId,
  onChangeFilter,
  onSelectInvoice,
}: CashierPendingListProps) {
  const totalShiftRevenue = shift.cashRevenue + shift.qrRevenue;

  return (
    <div className="flex flex-col gap-4">
      {/* TN-01: Dashboard Thu ngân KPIs */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3.5 shadow-sm">
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Chờ thanh toán
          </p>
          <p className="font-headline text-headline-md text-on-warning-container tabular-nums mt-1">
            {pendingCount} bàn
          </p>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3.5 shadow-sm">
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Giao dịch ca
          </p>
          <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
            {shift.txCount}
          </p>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3.5 shadow-sm">
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Doanh thu ca
          </p>
          <p className="font-headline text-title-lg text-light-primary tabular-nums mt-1.5">
            {formatVnd(totalShiftRevenue)}
          </p>
        </div>
      </div>

      {/* TN-02: Yêu cầu thanh toán */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="px-4 py-3 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Yêu cầu thanh toán (TN-02)
          </h2>
          <div
            role="tablist"
            aria-label="Lọc phương thức thanh toán"
            className="flex items-center gap-1"
          >
            {PAYMENT_FILTER_OPTIONS.map((opt) => {
              const active = methodFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeFilter(opt.key)}
                  className={`px-2.5 py-1 rounded-md font-body text-label-sm transition-colors cursor-pointer ${
                    active
                      ? "bg-light-primary text-light-on-primary font-medium"
                      : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {invoices.length === 0 ? (
          <EmptyState
            icon={<Receipt className="w-8 h-8" />}
            title="Không có bàn chờ thanh toán"
            description="Tất cả yêu cầu thanh toán trong bộ lọc hiện tại đã được xử lý."
          />
        ) : (
          <div className="divide-y divide-light-outline-variant">
            {invoices.map((inv) => {
              const selected = selectedInvoiceId === inv.id;
              const badgeClass =
                inv.method === "cash"
                  ? METHOD_BADGE_CLASSES.cash
                  : inv.statusTone === "success"
                    ? METHOD_BADGE_CLASSES.qr_verified
                    : METHOD_BADGE_CLASSES.qr_pending;

              return (
                <button
                  key={inv.id}
                  type="button"
                  onClick={() => onSelectInvoice(inv.id)}
                  className={`w-full text-left p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    selected
                      ? "bg-light-primary-container/40 border-l-4 border-light-primary"
                      : "bg-light-surface-container-lowest hover:bg-light-surface-container-low"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                        {inv.tableName}
                      </span>
                      <span className="font-mono text-mono-md text-light-on-surface-variant">
                        {inv.code}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span
                        className={`px-2 py-0.5 rounded font-body text-label-sm ${badgeClass}`}
                      >
                        {PAYMENT_METHOD_LABELS[inv.method]}
                      </span>
                      <span
                        className={`font-body text-body-sm ${
                          inv.statusTone === "success"
                            ? "text-light-primary font-medium"
                            : "text-light-on-surface-variant"
                        }`}
                      >
                        {inv.statusLabel}
                      </span>
                    </div>
                  </div>
                  <span className="font-headline text-title-lg text-light-on-surface tabular-nums whitespace-nowrap">
                    {formatVnd(inv.total)}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
