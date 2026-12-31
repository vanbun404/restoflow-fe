"use client";

import { useState, type FormEvent } from "react";
import { ModalDialog } from "@/components/ui";

interface CategoryFormModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (name: string) => void;
}

export function CategoryFormModal({
  open,
  onClose,
  onCreate,
}: CategoryFormModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onCreate(trimmed);
  }

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Thêm danh mục mới"
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
        <div>
          <label
            htmlFor="category-name-input"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Tên danh mục <span className="text-danger">*</span>
          </label>
          <input
            id="category-name-input"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="VD: Tráng miệng"
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>
        <div>
          <label
            htmlFor="category-desc-input"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Mô tả ngắn
          </label>
          <input
            id="category-desc-input"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Các món bánh ngọt, chè, trái cây..."
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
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
            Tạo danh mục
          </button>
        </div>
      </form>
    </ModalDialog>
  );
}
