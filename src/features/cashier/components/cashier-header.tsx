"use client";

import { Lock, LogOut, UserRound } from "lucide-react";
import { RestoFlowLogo, StatusBadge } from "@/components/ui";
import type { CashierMainTab } from "../types/cashier.types";

interface CashierHeaderProps {
  cashierName: string;
  shiftOpenedAt: string;
  isShiftClosed: boolean;
  activeTab: CashierMainTab;
  pendingReconcileCount: number;
  onChangeTab: (tab: CashierMainTab) => void;
  onOpenShiftModal: () => void;
  onLogout: () => void;
}

export function CashierHeader({
  cashierName,
  shiftOpenedAt,
  isShiftClosed,
  activeTab,
  pendingReconcileCount,
  onChangeTab,
  onOpenShiftModal,
  onLogout,
}: CashierHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
      {/* Brand & Shift Info */}
      <div className="flex items-center gap-3 min-w-0">
        <RestoFlowLogo size={40} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-headline text-title-lg text-light-on-surface">
              RestoFlow POS
            </span>
            <StatusBadge tone="primary">Thu ngân</StatusBadge>
            <StatusBadge tone={isShiftClosed ? "neutral" : "success"} dot>
              {isShiftClosed ? "Đã chốt ca" : "Đang mở ca"}
            </StatusBadge>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1.5 mt-0.5 truncate">
            <UserRound className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {cashierName} · Ca tối ({shiftOpenedAt} – 22:00)
            </span>
          </p>
        </div>
      </div>

      {/* Center View Switcher (TN-01..05 | TN-06 | TN-07) */}
      <div
        role="tablist"
        aria-label="Chuyển màn hình thu ngân"
        className="flex items-center gap-1 bg-light-surface-container-low p-1 rounded-lg border border-light-outline-variant overflow-x-auto max-w-full"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "pos"}
          onClick={() => onChangeTab("pos")}
          className={`px-3.5 py-1.5 rounded-md font-body text-label-md transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === "pos"
              ? "bg-light-surface-container-lowest text-light-on-surface font-medium shadow-sm"
              : "text-light-on-surface-variant hover:text-light-on-surface"
          }`}
        >
          Thu tiền &amp; Hóa đơn
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "history"}
          onClick={() => onChangeTab("history")}
          className={`px-3.5 py-1.5 rounded-md font-body text-label-md transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === "history"
              ? "bg-light-surface-container-lowest text-light-on-surface font-medium shadow-sm"
              : "text-light-on-surface-variant hover:text-light-on-surface"
          }`}
        >
          Lịch sử hóa đơn (TN-06)
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "reconcile"}
          onClick={() => onChangeTab("reconcile")}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md font-body text-label-md transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === "reconcile"
              ? "bg-light-surface-container-lowest text-light-on-surface font-medium shadow-sm"
              : "text-light-on-surface-variant hover:text-light-on-surface"
          }`}
        >
          <span>Đối soát (TN-07)</span>
          {pendingReconcileCount > 0 ? (
            <span className="px-1.5 py-0.2 rounded-full bg-danger-container text-on-danger-container text-label-sm font-semibold tabular-nums">
              {pendingReconcileCount}
            </span>
          ) : null}
        </button>
      </div>

      {/* Right Shift Management (TN-08) & Logout */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenShiftModal}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-light-primary-container text-light-on-primary-container font-body text-label-md font-medium hover:opacity-90 transition-opacity cursor-pointer"
        >
          <Lock className="w-[17px] h-[17px]" />
          <span>Quản lý &amp; Kết ca (TN-08)</span>
        </button>

        <button
          type="button"
          onClick={onLogout}
          title="Đăng xuất khỏi POS"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-danger-container hover:text-on-danger-container hover:border-danger-container transition-colors font-body text-label-md cursor-pointer"
        >
          <LogOut className="w-[17px] h-[17px]" />
          <span className="hidden sm:inline">Đăng xuất</span>
        </button>
      </div>
    </header>
  );
}
