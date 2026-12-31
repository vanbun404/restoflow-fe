"use client";

import { Download, Printer, RefreshCw } from "lucide-react";
import { StatusBadge } from "@/components/ui";
import type { AdminTableRecord } from "./tables.types";

interface TableQrPreviewCardProps {
  table: AdminTableRecord;
  onDownloadPng: () => void;
  onRotateQr: () => void;
}

export function TableQrPreviewCard({
  table,
  onDownloadPng,
  onRotateQr,
}: TableQrPreviewCardProps) {
  return (
    <article className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col gap-4">
      <header className="flex items-center justify-between gap-2 pb-3 border-b border-light-outline-variant">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            {table.name} · {table.zone}
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
            {table.seats} chỗ ngồi ·{" "}
            {table.status === "active" ? "Đang kích hoạt" : "Ngừng sử dụng"}
          </p>
        </div>
        <StatusBadge tone="primary">QR Bàn</StatusBadge>
      </header>

      <div className="p-5 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col items-center gap-3 text-center">
        <div className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
          <svg
            viewBox="0 0 120 120"
            className="w-36 h-36"
            role="img"
            aria-label={`Mã QR đặt món cho ${table.name}`}
          >
            <rect width="120" height="120" fill="#FFFFFF" />
            <rect
              x="8"
              y="8"
              width="32"
              height="32"
              rx="3"
              fill="none"
              stroke="#0F172A"
              strokeWidth="5"
            />
            <rect x="17" y="17" width="14" height="14" rx="1.5" fill="#166534" />
            <rect
              x="80"
              y="8"
              width="32"
              height="32"
              rx="3"
              fill="none"
              stroke="#0F172A"
              strokeWidth="5"
            />
            <rect x="89" y="17" width="14" height="14" rx="1.5" fill="#166534" />
            <rect
              x="8"
              y="80"
              width="32"
              height="32"
              rx="3"
              fill="none"
              stroke="#0F172A"
              strokeWidth="5"
            />
            <rect x="17" y="89" width="14" height="14" rx="1.5" fill="#166534" />
            <rect x="48" y="10" width="7" height="7" fill="#0F172A" />
            <rect x="62" y="10" width="7" height="7" fill="#0F172A" />
            <rect x="48" y="24" width="7" height="7" fill="#0F172A" />
            <rect x="55" y="31" width="7" height="7" fill="#0F172A" />
            <rect x="10" y="48" width="7" height="7" fill="#0F172A" />
            <rect x="24" y="48" width="14" height="7" fill="#0F172A" />
            <rect x="48" y="48" width="24" height="24" rx="3" fill="#166534" />
            <rect x="55" y="55" width="10" height="10" rx="1" fill="#FFFFFF" />
            <rect x="80" y="48" width="7" height="14" fill="#0F172A" />
            <rect x="94" y="48" width="14" height="7" fill="#0F172A" />
            <rect x="10" y="62" width="14" height="7" fill="#0F172A" />
            <rect x="31" y="62" width="7" height="7" fill="#0F172A" />
            <rect x="87" y="62" width="14" height="7" fill="#0F172A" />
            <rect x="48" y="80" width="7" height="14" fill="#0F172A" />
            <rect x="62" y="80" width="14" height="7" fill="#0F172A" />
            <rect x="80" y="80" width="14" height="14" fill="#0F172A" />
            <rect x="101" y="80" width="7" height="7" fill="#0F172A" />
            <rect x="55" y="96" width="14" height="12" fill="#0F172A" />
            <rect x="80" y="101" width="7" height="7" fill="#0F172A" />
            <rect x="94" y="94" width="14" height="14" fill="#0F172A" />
          </svg>
        </div>
        <div>
          <p className="font-mono text-title-md text-light-on-surface">
            {table.qrCode}
          </p>
          <p className="font-mono text-body-sm text-light-on-surface-variant mt-0.5">
            {table.qrUrl}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={onDownloadPng}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md hover:opacity-90 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Tải ảnh PNG</span>
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-md hover:bg-light-surface-container-low cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>In thẻ bàn</span>
        </button>
      </div>

      <footer className="pt-3 border-t border-light-outline-variant flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onRotateQr}
          className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-label-md hover:bg-light-surface-container cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Thay mã QR mới</span>
        </button>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Khi thay mã mới, mã QR cũ của bàn này sẽ ngừng hiệu lực ngay lập tức.
        </p>
      </footer>
    </article>
  );
}
