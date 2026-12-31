"use client";

import { AlertTriangle, CircleX, Package, ReceiptText } from "lucide-react";
import { KITCHEN_STATION_LABELS } from "../constants/kitchen.constants";
import type {
  KitchenCancelRequest,
  KitchenTicket,
  ShortageOption,
} from "../types/kitchen.types";
import { formatElapsedTime } from "../utils/kitchen.utils";

interface KitchenSidebarProps {
  selectedTicket: KitchenTicket | null;
  cancelRequests: KitchenCancelRequest[];
  onResolveCancel: (id: string, action: "approved" | "rejected") => void;
  shortageOptions: ShortageOption[];
  selectedShortage: string;
  onChangeShortage: (value: string) => void;
  onReportShortage: () => void;
}

export function KitchenSidebar({
  selectedTicket,
  cancelRequests,
  onResolveCancel,
  shortageOptions,
  selectedShortage,
  onChangeShortage,
  onReportShortage,
}: KitchenSidebarProps) {
  const pendingCancelCount = cancelRequests.filter(
    (item) => item.resolution === "pending",
  ).length;

  return (
    <aside className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-1 gap-4">
      {/* BP-02: Chi tiết món chế biến */}
      <section
        aria-label="Chi tiết món chế biến"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col gap-3"
      >
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-2.5">
          <div className="flex items-center gap-2">
            <ReceiptText className="w-5 h-5 text-light-primary shrink-0" />
            <h2 className="font-headline text-title-md text-light-on-surface">
              Chi tiết món (BP-02)
            </h2>
          </div>
          <span className="font-mono text-mono-md text-light-on-surface-variant">
            {selectedTicket?.orderCode ?? "—"}
          </span>
        </div>

        {selectedTicket ? (
          <>
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded bg-light-primary-container text-light-on-primary-container font-body text-label-md font-semibold tabular-nums">
                {selectedTicket.tableName}
              </span>
              <span className="font-body text-label-md text-light-on-surface-variant">
                {KITCHEN_STATION_LABELS[selectedTicket.station]}
              </span>
            </div>

            <div>
              <p className="font-body text-title-lg text-light-on-surface font-semibold">
                {selectedTicket.dishTitle}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 tabular-nums">
                {selectedTicket.status === "done"
                  ? (selectedTicket.completedSummary ?? "Đã hoàn thành")
                  : `Thời gian chờ: ${formatElapsedTime(selectedTicket.elapsedSeconds)}`}
              </p>
            </div>

            <div className="bg-light-surface-container-low rounded-lg p-2.5 flex flex-col gap-1">
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Ghi chú chế biến:
              </p>
              <p className="font-body text-body-sm text-light-on-surface font-medium">
                {selectedTicket.note || "Không có ghi chú"}
              </p>
            </div>

            {selectedTicket.allergy ? (
              <div
                className={`rounded-lg p-2.5 flex items-start gap-2 ${
                  selectedTicket.allergySeverity === "warning"
                    ? "bg-warning-container text-on-warning-container"
                    : "bg-danger-container text-on-danger-container"
                }`}
              >
                <AlertTriangle className="w-[18px] h-[18px] shrink-0 mt-0.5" />
                <div>
                  <p className="font-body text-label-sm font-semibold">
                    Lưu ý dị ứng:
                  </p>
                  <p className="font-body text-body-sm">
                    {selectedTicket.allergy}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-light-surface-container-low rounded-lg p-2.5">
                <p className="font-body text-label-sm text-light-on-surface-variant">
                  Lưu ý dị ứng:
                </p>
                <p className="font-body text-body-sm text-light-on-surface">
                  Không có
                </p>
              </div>
            )}
          </>
        ) : (
          <p className="font-body text-body-sm text-light-on-surface-variant py-4 text-center">
            Chọn một phiếu món để xem chi tiết.
          </p>
        )}
      </section>

      {/* BP-03: Yêu cầu hủy món */}
      <section
        aria-label="Yêu cầu hủy món"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col gap-3"
      >
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-2.5">
          <div className="flex items-center gap-2">
            <CircleX className="w-5 h-5 text-on-danger-container shrink-0" />
            <h2 className="font-headline text-title-md text-light-on-surface">
              Yêu cầu hủy (BP-03)
            </h2>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-danger-container text-on-danger-container font-body text-label-sm font-semibold tabular-nums">
            {pendingCancelCount}
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          {cancelRequests.map((item) => (
            <div
              key={item.id}
              className="bg-light-surface-container-low rounded-lg p-3 flex flex-col gap-2"
            >
              {item.resolution === "pending" ? (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-body text-label-md font-semibold text-light-on-surface tabular-nums">
                      {item.tableName} · {item.orderCode}
                    </span>
                    <span className="font-body text-label-sm text-light-on-surface-variant">
                      {item.timeAgo}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface font-medium">
                    {item.dishTitle}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Lý do: {item.reason}
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onResolveCancel(item.id, "approved")}
                      className="flex-1 py-1.5 px-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-sm font-medium hover:opacity-90 cursor-pointer"
                    >
                      Duyệt hủy
                    </button>
                    <button
                      type="button"
                      onClick={() => onResolveCancel(item.id, "rejected")}
                      className="flex-1 py-1.5 px-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-label-sm hover:bg-light-surface-container cursor-pointer"
                    >
                      Từ chối
                    </button>
                  </div>
                </>
              ) : (
                <p
                  className={`font-body text-body-sm font-medium ${
                    item.resolution === "approved"
                      ? "text-light-primary"
                      : "text-light-on-surface-variant"
                  }`}
                >
                  {item.resolution === "approved"
                    ? `Đã duyệt hủy · ${item.dishTitle} (${item.tableName})`
                    : `Đã từ chối hủy · ${item.dishTitle} (${item.tableName})`}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* BP-05: Báo thiếu nguyên liệu */}
      <section
        aria-label="Báo thiếu nguyên liệu"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col gap-3"
      >
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-2.5">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-on-warning-container shrink-0" />
            <h2 className="font-headline text-title-md text-light-on-surface">
              Báo thiếu NL (BP-05)
            </h2>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <label
            htmlFor="kitchen-shortage-select"
            className="font-body text-label-sm text-light-on-surface-variant"
          >
            Chọn nguyên liệu / món hết hàng:
          </label>
          <select
            id="kitchen-shortage-select"
            value={selectedShortage}
            onChange={(e) => onChangeShortage(e.target.value)}
            className="w-full rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface py-2 px-2.5 focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          >
            {shortageOptions.map((opt) => (
              <option key={opt.id} value={opt.label}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={onReportShortage}
            className="w-full py-2 px-3 rounded-lg bg-warning-container text-on-warning-container font-body text-label-md font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            Báo thiếu &amp; Tạm ngưng món
          </button>
        </div>
      </section>
    </aside>
  );
}
