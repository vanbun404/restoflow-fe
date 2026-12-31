import type { UiTone } from "@/components/ui";

export type PaymentMethod = "cash" | "qr";

export type PaymentMethodFilter = "all" | PaymentMethod;

export type CashierMainTab = "pos" | "history" | "reconcile";

export interface InvoiceLineItem {
  name: string;
  qty: number;
  unitPrice: number;
}

export interface PendingInvoice {
  id: string;
  code: string;
  tableName: string;
  sessionCode: string;
  openedAt: string;
  waiterName: string;
  method: PaymentMethod;
  statusLabel: string;
  statusTone: UiTone;
  items: InvoiceLineItem[];
  total: number;
  qrTxCode?: string;
  qrReceivedAt?: string;
  qrVerified?: boolean;
}

export interface PaidInvoiceRecord {
  id: string;
  code: string;
  tableName: string;
  paidAt: string;
  method: PaymentMethod;
  total: number;
  statusLabel: string;
}

export interface ReconcileException {
  id: string;
  invoiceCode: string;
  tableName: string;
  badgeLabel: string;
  badgeTone: "danger" | "warning";
  description: string;
  actionLabel: string;
  actionStyle: "primary" | "success";
  extraCashAmount?: number;
  resolved: boolean;
  resolvedText: string;
}

export interface CashierShiftSummary {
  openingCash: number;
  cashRevenue: number;
  qrRevenue: number;
  txCount: number;
  openedAt: string;
  isClosed: boolean;
}
