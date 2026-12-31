"use client";

import { useState } from "react";
import { Printer, Receipt, RefreshCw } from "lucide-react";
import { EmptyState, StatusBadge } from "@/components/ui";
import { formatVnd } from "@/utils/format";
import {
  PAYMENT_METHOD_LABELS,
  buildQuickCashOptions,
} from "../constants/cashier.constants";
import type { PendingInvoice } from "../types/cashier.types";

interface CashierInvoicePanelProps {
  invoice: PendingInvoice | null;
  onPrintTemp: (invoice: PendingInvoice) => void;
  onSyncBank: (invoice: PendingInvoice) => void;
  onCompletePayment: (invoice: PendingInvoice) => void;
}

export function CashierInvoicePanel({
  invoice,
  onPrintTemp,
  onSyncBank,
  onCompletePayment,
}: CashierInvoicePanelProps) {
  const defaultGiven = invoice
    ? invoice.id === "inv-2048"
      ? 350000
      : invoice.total
    : 0;
  const [cashGiven, setCashGiven] = useState<number>(defaultGiven);

  if (!invoice) {
    return (
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm p-6">
        <EmptyState
          icon={<Receipt className="w-10 h-10" />}
          title="Chưa chọn hóa đơn"
          description="Chọn một bàn ở danh sách bên trái để xem chi tiết hóa đơn và thực hiện thanh toán."
        />
      </div>
    );
  }

  const quickCashOptions = buildQuickCashOptions(invoice.total);
  const changeAmount = Math.max(0, cashGiven - invoice.total);
  const isCashInsufficient =
    invoice.method === "cash" && cashGiven < invoice.total;

  return (
    <div className="flex flex-col gap-4">
      {/* TN-03: Chi tiết hóa đơn */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Hóa đơn {invoice.code} · {invoice.tableName}
              </h2>
              <StatusBadge
                tone={invoice.method === "cash" ? "warning" : "info"}
              >
                {PAYMENT_METHOD_LABELS[invoice.method]}
              </StatusBadge>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
              Phiên {invoice.sessionCode} · Giờ vào {invoice.openedAt} · Phục
              vụ: {invoice.waiterName}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onPrintTemp(invoice)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-label-md hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            <Printer className="w-[17px] h-[17px]" />
            <span>In tạm tính</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant font-body text-label-md text-light-on-surface-variant">
                <th className="py-2.5 px-5">Món ăn / Đồ uống</th>
                <th className="py-2.5 px-3 text-center">SL</th>
                <th className="py-2.5 px-3 text-right">Đơn giá</th>
                <th className="py-2.5 px-5 text-right">Thành tiền</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant font-body text-body-md text-light-on-surface">
              {invoice.items.map((item) => (
                <tr key={item.name}>
                  <td className="py-2.5 px-5 font-medium">{item.name}</td>
                  <td className="py-2.5 px-3 text-center tabular-nums">
                    {item.qty}
                  </td>
                  <td className="py-2.5 px-3 text-right tabular-nums whitespace-nowrap">
                    {formatVnd(item.unitPrice)}
                  </td>
                  <td className="py-2.5 px-5 text-right font-medium tabular-nums whitespace-nowrap">
                    {formatVnd(item.qty * item.unitPrice)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3.5 bg-light-surface-container-low border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
          <div className="font-body text-body-sm text-light-on-surface-variant">
            Đã bao gồm VAT (8%) · Không áp dụng mã giảm giá
          </div>
          <div className="text-right">
            <span className="font-body text-label-md text-light-on-surface-variant mr-3">
              Tổng phải trả:
            </span>
            <span className="font-headline text-headline-md text-light-primary tabular-nums">
              {formatVnd(invoice.total)}
            </span>
          </div>
        </div>
      </div>

      {/* TN-04: Xác nhận thu tiền mặt */}
      {invoice.method === "cash" ? (
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-headline text-title-lg text-light-on-surface">
              Xác nhận thu tiền mặt (TN-04)
            </h3>
            <div className="flex flex-wrap items-center gap-1.5">
              {quickCashOptions.map((amount, idx) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => setCashGiven(amount)}
                  className="px-2.5 py-1 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-label-sm tabular-nums hover:border-light-primary transition-colors cursor-pointer"
                >
                  {idx === 0 ? "Vừa đủ" : formatVnd(amount)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-light-surface-container-low rounded-lg p-3">
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Tiền cần thu
              </p>
              <p className="font-headline text-title-lg text-light-on-surface tabular-nums mt-1">
                {formatVnd(invoice.total)}
              </p>
            </div>

            <div className="bg-light-surface-container-low rounded-lg p-3">
              <label
                htmlFor="cash-given-input"
                className="block font-body text-label-sm text-light-on-surface-variant"
              >
                Tiền khách đưa
              </label>
              <input
                id="cash-given-input"
                type="number"
                min={0}
                step={1000}
                value={cashGiven}
                onChange={(e) =>
                  setCashGiven(Math.max(0, parseInt(e.target.value, 10) || 0))
                }
                className="mt-1 w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-2.5 py-1 font-headline text-title-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>

            <div
              className={`rounded-lg p-3 ${
                isCashInsufficient
                  ? "bg-danger-container text-on-danger-container"
                  : "bg-success-container text-on-success-container"
              }`}
            >
              <p className="font-body text-label-sm">
                {isCashInsufficient ? "Còn thiếu" : "Tiền thừa trả khách"}
              </p>
              <p className="font-headline text-title-lg tabular-nums mt-1">
                {isCashInsufficient
                  ? formatVnd(invoice.total - cashGiven)
                  : formatVnd(changeAmount)}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              disabled={isCashInsufficient}
              onClick={() => onCompletePayment(invoice)}
              className="px-5 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg font-medium hover:opacity-90 disabled:opacity-45 disabled:cursor-not-allowed transition-opacity cursor-pointer"
            >
              Xác nhận đã thu tiền &amp; Xuất hóa đơn
            </button>
          </div>
        </div>
      ) : (
        /* TN-05: Theo dõi chuyển khoản VietQR */
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-headline text-title-lg text-light-on-surface">
              Theo dõi chuyển khoản VietQR (TN-05)
            </h3>
            <StatusBadge tone="success" dot>
              Xác minh tự động: Khớp số tiền
            </StatusBadge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-light-surface-container-low rounded-lg p-3.5">
            <div>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Mã giao dịch ngân hàng
              </p>
              <p className="font-mono text-mono-md text-light-on-surface mt-1">
                {invoice.qrTxCode ?? "RF261228-99412"}
              </p>
            </div>
            <div>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Số tiền nhận được
              </p>
              <p className="font-headline text-title-lg text-light-primary tabular-nums mt-0.5">
                {formatVnd(invoice.total)}
              </p>
            </div>
            <div>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Thời gian ghi nhận
              </p>
              <p className="font-body text-title-md text-light-on-surface tabular-nums mt-0.5">
                {invoice.qrReceivedAt ?? "19:06:24"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => onSyncBank(invoice)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-label-lg hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Kiểm tra lại</span>
            </button>
            <button
              type="button"
              onClick={() => onCompletePayment(invoice)}
              className="px-5 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              Xác nhận hoàn tất &amp; Đóng bàn
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
