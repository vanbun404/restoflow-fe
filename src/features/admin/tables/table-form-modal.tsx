"use client";

import { useState, type FormEvent } from "react";
import { ModalDialog } from "@/components/ui";
import { TABLE_ZONES } from "./tables.mock";
import type { AdminTableRecord, TableZone } from "./tables.types";

interface TableFormModalProps {
  open: boolean;
  editingTable: AdminTableRecord | null;
  onClose: () => void;
  onSave: (payload: { name: string; zone: TableZone; seats: number }) => void;
}

export function TableFormModal({
  open,
  editingTable,
  onClose,
  onSave,
}: TableFormModalProps) {
  const [name, setName] = useState(editingTable?.name ?? "");
  const [zone, setZone] = useState<TableZone>(editingTable?.zone ?? "Khu A");
  const [seats, setSeats] = useState<number>(editingTable?.seats ?? 4);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      zone,
      seats: Math.max(1, Number(seats) || 4),
    });
  }

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title={editingTable ? "Chỉnh sửa thông tin bàn" : "Thêm bàn mới"}
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
        <div>
          <label
            htmlFor="input-table-name"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Tên bàn
          </label>
          <input
            id="input-table-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="VD: Bàn 25"
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="input-table-zone"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Khu vực
            </label>
            <select
              id="input-table-zone"
              value={zone}
              onChange={(e) => setZone(e.target.value as TableZone)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              {TABLE_ZONES.map((z) => (
                <option key={z} value={z}>
                  {z}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="input-table-seats"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Số chỗ ngồi
            </label>
            <input
              id="input-table-seats"
              type="number"
              min={1}
              max={20}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </div>

        <footer className="pt-4 border-t border-light-outline-variant flex items-center justify-end gap-3">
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
            Lưu &amp; Tạo QR
          </button>
        </footer>
      </form>
    </ModalDialog>
  );
}
