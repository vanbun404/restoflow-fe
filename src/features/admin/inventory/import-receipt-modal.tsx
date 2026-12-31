"use client";

import { useState, type FormEvent } from "react";
import { ModalDialog } from "@/components/ui";
import { QUICK_IMPORT_MATERIALS, SUPPLIER_OPTIONS } from "./operations.mock";

interface ImportReceiptModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (payload: {
    supplier: string;
    summary: string;
    total: number;
    status: "pending" | "completed";
  }) => void;
}

export function ImportReceiptModal({
  open,
  onClose,
  onCreate,
}: ImportReceiptModalProps) {
  const [supplier, setSupplier] = useState<string>(SUPPLIER_OPTIONS[0]);
  const [mainMaterial, setMainMaterial] = useState<string>(
    QUICK_IMPORT_MATERIALS[0],
  );
  const [total, setTotal] = useState("2800000");
  const [status, setStatus] = useState<"pending" | "completed">("pending");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onCreate({
      supplier,
      summary: mainMaterial,
      total: Math.max(0, Number(total) || 0),
      status,
    });
  }

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Tạo phiếu nhập hàng mới"
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
        <div>
          <label
            htmlFor="imp-supplier-input"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Nhà cung cấp <span className="text-danger">*</span>
          </label>
          <select
            id="imp-supplier-input"
            value={supplier}
            onChange={(e) => setSupplier(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          >
            {SUPPLIER_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="imp-material-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Nguyên liệu chính
            </label>
            <select
              id="imp-material-input"
              value={mainMaterial}
              onChange={(e) => setMainMaterial(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              {QUICK_IMPORT_MATERIALS.map((mat) => (
                <option key={mat} value={mat}>
                  {mat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="imp-total-input"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Tổng giá trị (VNĐ) <span className="text-danger">*</span>
            </label>
            <input
              id="imp-total-input"
              type="number"
              min={10000}
              step={10000}
              required
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="imp-status-input"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Trạng thái phiếu
          </label>
          <select
            id="imp-status-input"
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as "pending" | "completed")
            }
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          >
            <option value="pending">Chờ giao hàng</option>
            <option value="completed">Đã nhập kho ngay</option>
          </select>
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
            Tạo phiếu nhập
          </button>
        </div>
      </form>
    </ModalDialog>
  );
}
