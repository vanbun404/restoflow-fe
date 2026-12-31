"use client";

import { useState, type FormEvent } from "react";
import { ModalDialog } from "@/components/ui";
import { formatQty } from "@/utils/format";
import type { InventoryMaterial } from "./inventory.types";

interface QuickRestockModalProps {
  item: InventoryMaterial | null;
  onClose: () => void;
  onConfirm: (item: InventoryMaterial, addedQty: number) => void;
}

export function QuickRestockModal({
  item,
  onClose,
  onConfirm,
}: QuickRestockModalProps) {
  const [qty, setQty] = useState(
    item ? String(Math.max(5, item.minStock)) : "5",
  );

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!item) return;
    const addQty = Number(qty) || 0;
    if (addQty > 0) {
      onConfirm(item, addQty);
    }
  }

  return (
    <ModalDialog
      open={Boolean(item)}
      onClose={onClose}
      title="Nhập bổ sung nguyên liệu"
      maxWidth="md"
    >
      {item ? (
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div className="p-3 rounded-lg bg-light-surface-container-low">
            <p className="font-body text-title-md text-light-on-surface">
              {item.name} ({item.sku})
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
              Tồn hiện tại: {formatQty(item.stock, item.unit)} · Tối thiểu:{" "}
              {formatQty(item.minStock, item.unit)}
            </p>
          </div>
          <div>
            <label
              htmlFor="restock-qty-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Số lượng nhập thêm
            </label>
            <div className="flex items-center gap-2">
              <input
                id="restock-qty-input"
                type="number"
                min={0.5}
                step={0.5}
                required
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
              <span className="font-body text-body-md text-light-on-surface-variant">
                {item.unit}
              </span>
            </div>
          </div>
          <div className="pt-3 border-t border-light-outline-variant flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 cursor-pointer"
            >
              Xác nhận nhập kho
            </button>
          </div>
        </form>
      ) : null}
    </ModalDialog>
  );
}
