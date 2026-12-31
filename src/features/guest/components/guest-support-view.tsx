"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CircleX, Flame, Headphones, Send } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import {
  GUEST_SUPPORT_PRESETS,
  GUEST_TABLE_INFO,
} from "../constants/guest.constants";
import { useGuest } from "../context/guest-provider";
import type { GuestSupportType } from "../types/guest.types";

const SUPPORT_TYPES: {
  key: GuestSupportType;
  label: string;
  ctaLabel: string;
  icon: typeof Headphones;
}[] = [
  {
    key: "call",
    label: "Gọi nhân viên",
    ctaLabel: "Gửi yêu cầu gọi nhân viên",
    icon: Headphones,
  },
  {
    key: "rush",
    label: "Hối món",
    ctaLabel: "Gửi yêu cầu hối món",
    icon: Flame,
  },
  {
    key: "cancel",
    label: "Hủy món",
    ctaLabel: "Gửi yêu cầu hủy món",
    icon: CircleX,
  },
];

export function GuestSupportView() {
  const { supportLogs, sendSupportRequest } = useGuest();
  const [type, setType] = useState<GuestSupportType>("call");
  const [selectedPresets, setSelectedPresets] = useState<string[]>([]);
  const [note, setNote] = useState("");

  const activeConfig =
    SUPPORT_TYPES.find((t) => t.key === type) ?? SUPPORT_TYPES[0];
  const presets = GUEST_SUPPORT_PRESETS[type];

  function togglePreset(label: string) {
    setSelectedPresets((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label],
    );
  }

  function handleChangeType(next: GuestSupportType) {
    setType(next);
    setSelectedPresets([]);
  }

  function handleSend() {
    const combined = [...selectedPresets, note.trim()]
      .filter(Boolean)
      .join(" · ");
    sendSupportRequest(type, combined);
    setSelectedPresets([]);
    setNote("");
  }

  return (
    <>
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-2 sm:rounded-t-2xl">
        <div className="flex items-center gap-2">
          <Link
            href={ROUTES.GUEST.MENU}
            aria-label="Quay lại"
            className="w-9 h-9 rounded-lg hover:bg-light-surface-container-low flex items-center justify-center text-light-on-surface"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-headline text-title-lg text-light-on-surface">
            Yêu cầu hỗ trợ
          </h1>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-body text-label-sm font-medium">
          {GUEST_TABLE_INFO.tableName}
        </span>
      </header>

      <main className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4">
        {/* 3 Support Type Cards */}
        <section className="grid grid-cols-3 gap-2.5">
          {SUPPORT_TYPES.map((item) => {
            const Icon = item.icon;
            const active = type === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleChangeType(item.key)}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? "bg-light-primary-container/50 border-light-primary text-light-primary font-semibold"
                    : "bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant hover:border-light-primary"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-body text-label-sm text-center">
                  {item.label}
                </span>
              </button>
            );
          })}
        </section>

        {/* Quick Presets */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col gap-2.5">
          <h2 className="font-body text-title-md text-light-on-surface font-semibold">
            Bạn cần hỗ trợ gì tại {GUEST_TABLE_INFO.tableName}?
          </h2>
          <div className="flex flex-wrap gap-2">
            {presets.map((preset) => {
              const selected = selectedPresets.includes(preset);
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => togglePreset(preset)}
                  className={`px-3 py-1.5 rounded-full font-body text-label-md transition-colors cursor-pointer ${
                    selected
                      ? "bg-light-primary text-light-on-primary font-medium"
                      : "bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container"
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>
        </section>

        {/* Note Input */}
        <section>
          <label
            htmlFor="guest-support-note"
            className="block font-body text-title-md text-light-on-surface font-semibold mb-1.5"
          >
            Lời nhắn thêm cho nhân viên
          </label>
          <textarea
            id="guest-support-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ví dụ: Cho mình xin thêm 2 bộ chén đũa..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </section>

        {/* Sent Requests History */}
        <section className="flex flex-col gap-2.5">
          <h2 className="font-body text-title-md text-light-on-surface font-semibold">
            Yêu cầu đã gửi
          </h2>
          {supportLogs.map((log) => (
            <div
              key={log.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3.5 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="font-body text-title-md text-light-on-surface font-medium truncate">
                  {log.title}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 tabular-nums">
                  {log.time} · {log.typeLabel}
                </p>
              </div>
              <span
                className={`shrink-0 px-2.5 py-0.5 rounded-full font-body text-[11px] font-medium ${
                  log.done
                    ? "bg-success-container text-on-success-container"
                    : "bg-warning-container text-on-warning-container"
                }`}
              >
                ● {log.statusLabel}
              </span>
            </div>
          ))}
        </section>
      </main>

      <div className="sticky bottom-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant p-4 sm:rounded-b-2xl">
        <button
          type="button"
          onClick={handleSend}
          className="w-full py-3.5 px-4 rounded-xl bg-light-primary text-light-on-primary font-body text-label-lg font-medium inline-flex items-center justify-center gap-2 hover:opacity-90 cursor-pointer"
        >
          <Send className="w-[18px] h-[18px]" />
          <span>{activeConfig.ctaLabel}</span>
        </button>
      </div>
    </>
  );
}
