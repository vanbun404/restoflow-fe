"use client";

import { useState, type FormEvent } from "react";
import { ModalDialog } from "@/components/ui";
import { WAREHOUSE_INGREDIENT_CATALOG } from "./recipes.mock";
import type { RecipeIngredientLine } from "./recipes.types";

interface RecipeIngredientModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (ingredient: RecipeIngredientLine) => void;
}

export function RecipeIngredientModal({
  open,
  onClose,
  onAdd,
}: RecipeIngredientModalProps) {
  const [selectedSku, setSelectedSku] = useState(
    WAREHOUSE_INGREDIENT_CATALOG[0].sku,
  );
  const [qty, setQty] = useState("50");

  const catalogItem =
    WAREHOUSE_INGREDIENT_CATALOG.find((item) => item.sku === selectedSku) ??
    WAREHOUSE_INGREDIENT_CATALOG[0];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const qtyNum = Math.max(1, Number(qty) || 1);
    onAdd({ ...catalogItem, qty: qtyNum });
  }

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Thêm nguyên liệu vào công thức"
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
        <div>
          <label
            htmlFor="ing-select"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Chọn nguyên liệu từ kho <span className="text-danger">*</span>
          </label>
          <select
            id="ing-select"
            value={selectedSku}
            onChange={(e) => setSelectedSku(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          >
            {WAREHOUSE_INGREDIENT_CATALOG.map((item) => (
              <option key={item.sku} value={item.sku}>
                {item.name} ({item.unitLabel})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="ing-qty-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Định lượng / 1 phần <span className="text-danger">*</span>
            </label>
            <input
              id="ing-qty-input"
              type="number"
              min={1}
              step={1}
              required
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
          <div>
            <label
              htmlFor="ing-unit-display"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Đơn vị tính
            </label>
            <input
              id="ing-unit-display"
              type="text"
              readOnly
              value={catalogItem.unit}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant font-body text-body-md"
            />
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
            Thêm vào công thức
          </button>
        </div>
      </form>
    </ModalDialog>
  );
}
