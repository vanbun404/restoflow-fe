"use client";

import { CheckCircle2 } from "lucide-react";
import { formatQty, formatSignedQty } from "@/utils/format";
import type { StocktakeItem } from "./operations.types";

interface StocktakeTabProps {
  items: StocktakeItem[];
  onUpdateItem: (
    index: number,
    patch: Partial<Pick<StocktakeItem, "actualQty" | "note">>,
  ) => void;
  onFinalize: () => void;
}

export function StocktakeTab({
  items,
  onUpdateItem,
  onFinalize,
}: StocktakeTabProps) {
  return (
    <section
      aria-label="Phiếu kiểm kê đối soát tồn kho"
      className="flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Phiếu kiểm kê định kỳ #KK-2026-12
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
            Nhập số lượng cân đếm thực tế để hệ thống tự động tính chênh lệch và
            điều chỉnh sổ sách.
          </p>
        </div>
        <button
          type="button"
          onClick={onFinalize}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 cursor-pointer"
        >
          <CheckCircle2 className="w-[18px] h-[18px]" />
          <span>Chốt phiếu kiểm kê</span>
        </button>
      </div>

      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[190px]">
                  Nguyên liệu
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[116px]">
                  Tồn sổ sách
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[148px]">
                  Tồn thực tế
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[112px]">
                  Chênh lệch
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[180px]">
                  Ghi chú đối soát
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {items.map((item, idx) => {
                const diff = Number((item.actualQty - item.bookQty).toFixed(2));
                const diffText = formatSignedQty(diff, item.unit);
                const diffClass =
                  diff < 0
                    ? "text-danger"
                    : diff > 0
                      ? "text-success"
                      : "text-light-on-surface-variant";

                return (
                  <tr
                    key={item.sku}
                    className="hover:bg-light-surface-container-low transition-colors"
                  >
                    <td className="px-4 py-3">
                      <p className="font-body text-title-md text-light-on-surface">
                        {item.name}
                      </p>
                      <p className="font-mono text-mono-md text-light-outline mt-0.5">
                        {item.sku}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-right font-body text-body-md text-light-on-surface tabular-nums whitespace-nowrap">
                      {formatQty(item.bookQty, item.unit, 2)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          step={0.1}
                          value={item.actualQty}
                          onChange={(e) =>
                            onUpdateItem(idx, {
                              actualQty: Math.max(
                                0,
                                Number(e.target.value) || 0,
                              ),
                            })
                          }
                          aria-label={`Tồn thực tế ${item.name}`}
                          className="w-24 py-1.5 px-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums text-right focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                        />
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          {item.unit}
                        </span>
                      </div>
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-body text-title-md tabular-nums whitespace-nowrap ${diffClass}`}
                    >
                      {diffText}
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={item.note}
                        onChange={(e) =>
                          onUpdateItem(idx, { note: e.target.value })
                        }
                        aria-label={`Ghi chú ${item.name}`}
                        className="w-full py-1.5 px-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
