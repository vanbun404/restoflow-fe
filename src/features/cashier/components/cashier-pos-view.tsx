"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ToastBanner } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/features/auth";
import { useToast } from "@/hooks/use-toast";
import {
  INITIAL_PAID_INVOICES,
  INITIAL_PENDING_INVOICES,
  INITIAL_RECONCILE_EXCEPTIONS,
  INITIAL_SHIFT_SUMMARY,
} from "../constants/cashier.constants";
import type {
  CashierMainTab,
  CashierShiftSummary,
  PaidInvoiceRecord,
  PaymentMethodFilter,
  PendingInvoice,
  ReconcileException,
} from "../types/cashier.types";
import { CashierHeader } from "./cashier-header";
import { CashierHistoryTab } from "./cashier-history-tab";
import { CashierInvoicePanel } from "./cashier-invoice-panel";
import { CashierPendingList } from "./cashier-pending-list";
import { CashierReconcileTab } from "./cashier-reconcile-tab";
import { CashierShiftModal } from "./cashier-shift-modal";

function getCurrentTimeHHMM(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

export function CashierPosView() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { toast, showToast } = useToast(2400);

  const [pendingInvoices, setPendingInvoices] = useState<PendingInvoice[]>(
    INITIAL_PENDING_INVOICES,
  );
  const [paidInvoices, setPaidInvoices] = useState<PaidInvoiceRecord[]>(
    INITIAL_PAID_INVOICES,
  );
  const [reconcileItems, setReconcileItems] = useState<ReconcileException[]>(
    INITIAL_RECONCILE_EXCEPTIONS,
  );
  const [shift, setShift] = useState<CashierShiftSummary>(
    INITIAL_SHIFT_SUMMARY,
  );

  const [activeTab, setActiveTab] = useState<CashierMainTab>("pos");
  const [methodFilter, setMethodFilter] = useState<PaymentMethodFilter>("all");
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(
    INITIAL_PENDING_INVOICES[0]?.id ?? null,
  );
  const [shiftModalOpen, setShiftModalOpen] = useState(false);

  const filteredPending = useMemo(() => {
    if (methodFilter === "all") return pendingInvoices;
    return pendingInvoices.filter((inv) => inv.method === methodFilter);
  }, [pendingInvoices, methodFilter]);

  const selectedInvoice = useMemo(() => {
    return (
      filteredPending.find((inv) => inv.id === selectedInvoiceId) ??
      filteredPending[0] ??
      null
    );
  }, [filteredPending, selectedInvoiceId]);

  const pendingReconcileCount = useMemo(
    () => reconcileItems.filter((item) => !item.resolved).length,
    [reconcileItems],
  );

  function handleCompletePayment(invoice: PendingInvoice) {
    setPendingInvoices((prev) => prev.filter((item) => item.id !== invoice.id));

    const paidRecord: PaidInvoiceRecord = {
      id: `paid-${Date.now()}`,
      code: invoice.code,
      tableName: invoice.tableName,
      paidAt: getCurrentTimeHHMM(),
      method: invoice.method,
      total: invoice.total,
      statusLabel: "Đã thanh toán",
    };
    setPaidInvoices((prev) => [paidRecord, ...prev]);

    setShift((prev) => ({
      ...prev,
      txCount: prev.txCount + 1,
      cashRevenue:
        invoice.method === "cash"
          ? prev.cashRevenue + invoice.total
          : prev.cashRevenue,
      qrRevenue:
        invoice.method === "qr"
          ? prev.qrRevenue + invoice.total
          : prev.qrRevenue,
    }));

    showToast(
      invoice.method === "cash"
        ? `Đã thu tiền mặt ${invoice.code} (${invoice.tableName}) & xuất hóa đơn`
        : `Đã xác nhận chuyển khoản ${invoice.code} & đóng ${invoice.tableName}`,
    );
  }

  function handleResolveReconcile(id: string) {
    const target = reconcileItems.find((item) => item.id === id);
    if (!target || target.resolved) return;

    setReconcileItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, resolved: true } : item)),
    );

    if (target.extraCashAmount) {
      setShift((prev) => ({
        ...prev,
        cashRevenue: prev.cashRevenue + (target.extraCashAmount ?? 0),
      }));
    }

    showToast(target.resolvedText);
  }

  function handleConfirmShiftAction() {
    setShift((prev) => {
      const nextClosed = !prev.isClosed;
      showToast(
        nextClosed
          ? "Đã chốt ca & xuất báo cáo bàn giao thu ngân"
          : "Đã mở lại ca thu ngân",
      );
      return { ...prev, isClosed: nextClosed };
    });
    setShiftModalOpen(false);
  }

  async function handleLogout() {
    await logout();
    router.push(ROUTES.AUTH.LOGIN);
  }

  const cashierDisplay = user?.displayName
    ? `Thu ngân: ${user.displayName}`
    : "Thu ngân: Thảo Vy";

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <CashierHeader
        cashierName={cashierDisplay}
        shiftOpenedAt={shift.openedAt}
        isShiftClosed={shift.isClosed}
        activeTab={activeTab}
        pendingReconcileCount={pendingReconcileCount}
        onChangeTab={setActiveTab}
        onOpenShiftModal={() => setShiftModalOpen(true)}
        onLogout={handleLogout}
      />

      <main className="flex-1 p-4 sm:p-6 pb-20 flex flex-col gap-5 max-w-[1600px] w-full mx-auto">
        {activeTab === "pos" ? (
          <section
            aria-label="Thu ngân và thanh toán"
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
          >
            <div className="lg:col-span-5">
              <CashierPendingList
                shift={shift}
                pendingCount={pendingInvoices.length}
                invoices={filteredPending}
                methodFilter={methodFilter}
                selectedInvoiceId={selectedInvoice?.id ?? null}
                onChangeFilter={setMethodFilter}
                onSelectInvoice={setSelectedInvoiceId}
              />
            </div>

            <div className="lg:col-span-7">
              <CashierInvoicePanel
                key={selectedInvoice?.id ?? "empty"}
                invoice={selectedInvoice}
                onPrintTemp={(inv) =>
                  showToast(`Đã gửi lệnh in tạm tính ${inv.code} (${inv.tableName})`)
                }
                onSyncBank={(inv) =>
                  showToast(`Đang đồng bộ lại sao kê VietQR cho ${inv.code}...`)
                }
                onCompletePayment={handleCompletePayment}
              />
            </div>
          </section>
        ) : activeTab === "history" ? (
          <CashierHistoryTab
            records={paidInvoices}
            onReprint={(rec) => showToast(`Đã in lại hóa đơn ${rec.code}`)}
          />
        ) : (
          <CashierReconcileTab
            items={reconcileItems}
            onResolve={handleResolveReconcile}
          />
        )}
      </main>

      <CashierShiftModal
        open={shiftModalOpen}
        cashierName={user?.displayName ?? "Thảo Vy"}
        shift={shift}
        onClose={() => setShiftModalOpen(false)}
        onConfirmCloseShift={handleConfirmShiftAction}
      />

      <ToastBanner message={toast} />
    </div>
  );
}
