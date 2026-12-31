"use client";

import { useState, type FormEvent } from "react";
import { ModalDialog } from "@/components/ui";
import { MATERIAL_GROUPS } from "./inventory.mock";
import type { InventoryMaterial, MaterialGroup } from "./inventory.types";

interface MaterialFormModalProps {
  open: boolean;
  defaultSku: string;
  onClose: () => void;
  onSave: (material: Omit<InventoryMaterial, "id" | "location">) => void;
}

export function MaterialFormModal({
  open,
  defaultSku,
  onClose,
  onSave,
}: MaterialFormModalProps) {
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [group, setGroup] = useState<MaterialGroup>("Thịt & Hải sản");
  const [unit, setUnit] = useState("kg");
  const [stock, setStock] = useState("10");
  const [minStock, setMinStock] = useState("3");
  const [unitPrice, setUnitPrice] = useState("250000");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      sku: sku.trim() || defaultSku,
      name: name.trim(),
      group,
      unit,
      stock: Math.max(0, Number(stock) || 0),
      minStock: Math.max(0, Number(minStock) || 1),
      unitPrice: Math.max(0, Number(unitPrice) || 50000),
    });
  }

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Thêm nguyên liệu mới"
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="mat-name-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Tên nguyên liệu <span className="text-danger">*</span>
            </label>
            <input
              id="mat-name-input"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Cá hồi Na Uy fillet"
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
          <div>
            <label
              htmlFor="mat-sku-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Mã SKU
            </label>
            <input
              id="mat-sku-input"
              type="text"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder={defaultSku}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-mono-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="mat-group-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Nhóm nguyên liệu
            </label>
            <select
              id="mat-group-input"
              value={group}
              onChange={(e) => setGroup(e.target.value as MaterialGroup)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              {MATERIAL_GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="mat-unit-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Đơn vị tính
            </label>
            <select
              id="mat-unit-input"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              <option value="kg">kg</option>
              <option value="lít">lít</option>
              <option value="hộp">hộp</option>
              <option value="chai">chai</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="mat-stock-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Tồn ban đầu
            </label>
            <input
              id="mat-stock-input"
              type="number"
              min={0}
              step={0.1}
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
          <div>
            <label
              htmlFor="mat-min-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Tồn tối thiểu
            </label>
            <input
              id="mat-min-input"
              type="number"
              min={0}
              step={0.1}
              value={minStock}
              onChange={(e) => setMinStock(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
          <div>
            <label
              htmlFor="mat-price-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Đơn giá (VNĐ)
            </label>
            <input
              id="mat-price-input"
              type="number"
              min={1000}
              step={1000}
              value={unitPrice}
              onChange={(e) => setUnitPrice(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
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
            Lưu nguyên liệu
          </button>
        </div>
      </form>
    </ModalDialog>
  );
}
