"use client";

import { useState, type FormEvent } from "react";
import { ModalDialog } from "@/components/ui";
import { EXPENSE_CATEGORIES } from "./expenses.mock";
import type { ExpenseCategory, ExpenseRecord } from "./expenses.types";

interface ExpenseFormModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (payload: Omit<ExpenseRecord, "id" | "code" | "date">) => void;
}

export function ExpenseFormModal({
  open,
  onClose,
  onSave,
}: ExpenseFormModalProps) {
  const [title, setTitle] = useState("");
  const [cat, setCat] = useState<ExpenseCategory>("Điện nước & Gas");
  const [amount, setAmount] = useState("3500000");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"paid" | "pending">("paid");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      title: title.trim(),
      note: note.trim() || "Ghi nhận chi phí vận hành",
      cat,
      amount: Math.max(0, Number(amount) || 0),
      status,
    });
  }

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Ghi nhận khoản chi mới"
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
        <div>
          <label
            htmlFor="exp-title-input"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Tên khoản chi <span className="text-danger">*</span>
          </label>
          <input
            id="exp-title-input"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="VD: Hóa đơn nước sạch tháng 12"
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="exp-cat-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Phân loại
            </label>
            <select
              id="exp-cat-input"
              value={cat}
              onChange={(e) => setCat(e.target.value as ExpenseCategory)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              {EXPENSE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="exp-amount-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Số tiền (VNĐ) <span className="text-danger">*</span>
            </label>
            <input
              id="exp-amount-input"
              type="number"
              min={10000}
              step={10000}
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="exp-note-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Diễn giải ngắn
            </label>
            <input
              id="exp-note-input"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Thanh toán chuyển khoản..."
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
          <div>
            <label
              htmlFor="exp-status-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Trạng thái
            </label>
            <select
              id="exp-status-input"
              value={status}
              onChange={(e) => setStatus(e.target.value as "paid" | "pending")}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              <option value="paid">Đã chi ngay</option>
              <option value="pending">Chờ duyệt chi</option>
            </select>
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
            Lưu khoản chi
          </button>
        </div>
      </form>
    </ModalDialog>
  );
}
