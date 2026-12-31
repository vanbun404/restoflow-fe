"use client";

import { AlertTriangle, CircleCheck } from "lucide-react";
import { ModalDialog } from "@/components/ui";
import { KITCHEN_STATION_LABELS } from "../constants/kitchen.constants";
import type { KitchenTicket } from "../types/kitchen.types";

interface AllergyConfirmModalProps {
  ticket: KitchenTicket | null;
  onClose: () => void;
  onConfirm: (ticket: KitchenTicket) => void;
}

export function AllergyConfirmModal({
  ticket,
  onClose,
  onConfirm,
}: AllergyConfirmModalProps) {
  return (
    <ModalDialog
      open={Boolean(ticket)}
      onClose={onClose}
      title="Xác nhận lưu ý dị ứng"
      maxWidth="md"
    >
      {ticket ? (
        <div className="p-6 flex flex-col gap-4">
          <div className="bg-danger-container text-on-danger-container rounded-lg p-3.5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-body text-title-md font-semibold">
                Cảnh báo dị ứng từ khách hàng
              </p>
              <p className="font-body text-body-md mt-0.5">{ticket.allergy}</p>
            </div>
          </div>

          <div className="bg-light-surface-container-low rounded-lg p-3.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-label-md">
              <span className="font-semibold text-light-on-surface">
                {ticket.tableName} · {ticket.orderCode}
              </span>
              <span className="text-light-on-surface-variant">
                {KITCHEN_STATION_LABELS[ticket.station]}
              </span>
            </div>
            <p className="font-body text-title-md text-light-on-surface font-semibold">
              {ticket.dishTitle}
            </p>
            {ticket.note ? (
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Ghi chú: {ticket.note}
              </p>
            ) : null}
          </div>

          <p className="font-body text-body-sm text-light-on-surface-variant">
            Theo quy trình an toàn thực phẩm, bếp cần xác nhận đã đọc kỹ thông
            tin dị ứng trước khi chuyển món sang trạng thái{" "}
            <strong className="text-light-on-surface">Đang chế biến</strong>.
          </p>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low cursor-pointer"
            >
              Để sau
            </button>
            <button
              type="button"
              onClick={() => onConfirm(ticket)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 cursor-pointer"
            >
              <CircleCheck className="w-[18px] h-[18px]" />
              <span>Đã đọc dị ứng &amp; Bắt đầu làm</span>
            </button>
          </div>
        </div>
      ) : null}
    </ModalDialog>
  );
}
