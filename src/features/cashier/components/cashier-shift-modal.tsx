"use client";

import { ModalDialog } from "@/components/ui";
import { formatVnd } from "@/utils/format";
import type { CashierShiftSummary } from "../types/cashier.types";

interface CashierShiftModalProps {
  open: boolean;
  cashierName: string;
  shift: CashierShiftSummary;
  onClose: () => void;
  onConfirmCloseShift: () => void;
}

export function CashierShiftModal({
  open,
  cashierName,
  shift,
  onClose,
  onConfirmCloseShift,
}: CashierShiftModalProps) {
  const totalRevenue = shift.cashRevenue + shift.qrRevenue;
  const expectedCashDrawer = shift.openingCash + shift.cashRevenue;

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Quản lý ca thu ngân (TN-08)"
      maxWidth="lg"
    >
      <div className="p-6 flex flex-col gap-4">
        <p className="font-body text-body-sm text-light-on-surface-variant -mt-2">
          Ca tối · Mở ca lúc {shift.openedAt} bởi {cashierName} ·{" "}
          {shift.txCount} giao dịch đã chốt
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-light-surface-container-low rounded-lg p-3">
            <p className="font-body text-label-sm text-light-on-surface-variant">
              Tiền quỹ đầu ca
            </p>
            <p className="font-headline text-title-lg text-light-on-surface tabular-nums mt-0.5">
              {formatVnd(shift.openingCash)}
            </p>
          </div>

          <div className="bg-light-surface-container-low rounded-lg p-3">
            <p className="font-body text-label-sm text-light-on-surface-variant">
              Tổng doanh thu ca
            </p>
            <p className="font-headline text-title-lg text-light-primary tabular-nums mt-0.5">
              {formatVnd(totalRevenue)}
            </p>
          </div>

          <div className="bg-light-surface-container-low rounded-lg p-3">
            <p className="font-body text-label-sm text-light-on-surface-variant">
              Thu tiền mặt
            </p>
            <p className="font-headline text-title-lg text-light-on-surface tabular-nums mt-0.5">
              {formatVnd(shift.cashRevenue)}
            </p>
          </div>

          <div className="bg-light-surface-container-low rounded-lg p-3">
            <p className="font-body text-label-sm text-light-on-surface-variant">
              Thu chuyển khoản QR
            </p>
            <p className="font-headline text-title-lg text-light-on-surface tabular-nums mt-0.5">
              {formatVnd(shift.qrRevenue)}
            </p>
          </div>
        </div>

        <div className="bg-light-primary-container rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-body text-title-md text-light-on-primary-container font-medium">
            Tổng tiền mặt trong két dự kiến:
          </span>
          <span className="font-headline text-headline-md text-light-on-primary-container tabular-nums">
            {formatVnd(expectedCashDrawer)}
          </span>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-light-outline-variant">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-label-md hover:bg-light-surface-container cursor-pointer"
          >
            Đóng
          </button>
          <button
            type="button"
            onClick={onConfirmCloseShift}
            className="px-5 py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md font-medium hover:opacity-90 cursor-pointer"
          >
            {shift.isClosed ? "Mở lại ca làm việc" : "Xác nhận kết ca"}
          </button>
        </div>
      </div>
    </ModalDialog>
  );
}
