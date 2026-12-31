"use client";

import { StatusBadge } from "@/components/ui";
import { formatVnd } from "@/utils/format";
import type { PurchaseReceipt } from "./operations.types";

interface PurchaseReceiptsTabProps {
  receipts: PurchaseReceipt[];
  onApprove: (id: string) => void;
}

export function PurchaseReceiptsTab({
  receipts,
  onApprove,
}: PurchaseReceiptsTabProps) {
  return (
    <section aria-label="Danh sách phiếu nhập hàng">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Danh sách phiếu nhập hàng
        </h2>
        <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
          Hiển thị {receipts.length} phiếu nhập
        </p>
      </div>

      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[140px]">
                  Mã phiếu
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[210px]">
                  Nhà cung cấp
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[100px]">
                  Mặt hàng
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[120px]">
                  Tổng tiền
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[132px]">
                  Trạng thái
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[120px]">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {receipts.map((r) => (
                <tr
                  key={r.id}
                  className="hover:bg-light-surface-container-low transition-colors"
                >
                  <td className="px-4 py-3">
                    <p className="font-mono text-mono-md text-light-on-surface">
                      {r.code}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      {r.time}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-body text-title-md text-light-on-surface">
                      {r.supplier}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      {r.summary}
                    </p>
                  </td>
                  <td className="px-4 py-3 font-body text-body-md text-light-on-surface tabular-nums whitespace-nowrap">
                    {r.itemsCount} mặt hàng
                  </td>
                  <td className="px-4 py-3 text-right font-body text-title-md text-light-on-surface tabular-nums whitespace-nowrap">
                    {formatVnd(r.total)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      tone={
                        r.status === "completed"
                          ? "success"
                          : r.status === "pending"
                            ? "info"
                            : "danger"
                      }
                      dot
                    >
                      {r.status === "completed"
                        ? "Đã nhập kho"
                        : r.status === "pending"
                          ? "Chờ giao"
                          : "Đã hủy"}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {r.status === "pending" ? (
                      <button
                        type="button"
                        onClick={() => onApprove(r.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md hover:opacity-90 whitespace-nowrap cursor-pointer"
                      >
                        Duyệt nhập
                      </button>
                    ) : (
                      <span className="font-body text-body-sm text-light-outline">
                        {r.status === "completed" ? "Hoàn tất" : "Đã đóng"}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
