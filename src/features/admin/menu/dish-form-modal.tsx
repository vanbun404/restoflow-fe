"use client";

import { useState, type FormEvent } from "react";
import { ModalDialog } from "@/components/ui";
import { ALLERGEN_OPTIONS } from "./menu.mock";
import type { AdminDish } from "./menu.types";

interface DishFormModalProps {
  open: boolean;
  editingDish: AdminDish | null;
  categories: string[];
  defaultSku: string;
  onClose: () => void;
  onSave: (payload: Omit<AdminDish, "id" | "image">) => void;
}

export function DishFormModal({
  open,
  editingDish,
  categories,
  defaultSku,
  onClose,
  onSave,
}: DishFormModalProps) {
  const [name, setName] = useState(editingDish?.name ?? "");
  const [price, setPrice] = useState(
    editingDish ? String(editingDish.price) : "",
  );
  const [category, setCategory] = useState(
    editingDish?.category ?? categories[0] ?? "Món chính",
  );
  const [sku, setSku] = useState(editingDish?.sku ?? defaultSku);
  const [description, setDescription] = useState(
    editingDish?.description ?? "",
  );
  const [allergens, setAllergens] = useState<string[]>(
    editingDish ? [...editingDish.allergens] : [],
  );
  const [selling, setSelling] = useState(editingDish?.selling ?? true);
  const [available, setAvailable] = useState(editingDish?.available ?? true);

  function toggleAllergen(value: string) {
    setAllergens((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value],
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      sku: sku.trim() || defaultSku,
      name: name.trim(),
      description: description.trim(),
      category,
      price: Math.max(0, Number(price) || 0),
      allergens,
      selling,
      available,
    });
  }

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title={editingDish ? "Chỉnh sửa món ăn" : "Thêm món ăn mới"}
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="dish-name-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Tên món ăn <span className="text-danger">*</span>
            </label>
            <input
              id="dish-name-input"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Bò bít tết sốt tiêu đen"
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
          <div>
            <label
              htmlFor="dish-price-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Giá bán (VNĐ) <span className="text-danger">*</span>
            </label>
            <input
              id="dish-price-input"
              type="number"
              min={1000}
              step={1000}
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="245000"
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="dish-category-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Danh mục
            </label>
            <select
              id="dish-category-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="dish-sku-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Mã món (SKU)
            </label>
            <input
              id="dish-sku-input"
              type="text"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="MN-007"
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-mono-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="dish-desc-input"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Mô tả món ăn
          </label>
          <textarea
            id="dish-desc-input"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Mô tả thành phần, khẩu phần hoặc cách chế biến..."
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>

        <div>
          <span className="block font-body text-label-md text-light-on-surface mb-2">
            Cảnh báo dị ứng
          </span>
          <div className="flex flex-wrap gap-2">
            {ALLERGEN_OPTIONS.map((a) => (
              <label
                key={a}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-low cursor-pointer font-body text-body-sm select-none"
              >
                <input
                  type="checkbox"
                  checked={allergens.includes(a)}
                  onChange={() => toggleAllergen(a)}
                  className="w-4 h-4 rounded accent-light-primary"
                />
                <span>{a}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-1">
          <label className="inline-flex items-center gap-2 cursor-pointer font-body text-body-md text-light-on-surface select-none">
            <input
              type="checkbox"
              checked={selling}
              onChange={(e) => setSelling(e.target.checked)}
              className="w-4 h-4 rounded accent-light-primary"
            />
            <span>Mở bán trên thực đơn</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer font-body text-body-md text-light-on-surface select-none">
            <input
              type="checkbox"
              checked={available}
              onChange={(e) => setAvailable(e.target.checked)}
              className="w-4 h-4 rounded accent-light-primary"
            />
            <span>Còn khả dụng hôm nay</span>
          </label>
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
            Lưu món ăn
          </button>
        </div>
      </form>
    </ModalDialog>
  );
}
