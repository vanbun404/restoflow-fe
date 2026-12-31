"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChefHat,
  Globe,
  Headphones,
  QrCode,
  Users,
  Utensils,
} from "lucide-react";
import { RestoFlowLogo, StatusBadge } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { GUEST_TABLE_INFO } from "../constants/guest.constants";
import { useGuest } from "../context/guest-provider";

export function GuestQrEntryView() {
  const { guestName, setGuestName } = useGuest();

  return (
    <div className="flex-1 flex flex-col px-4 py-5 gap-5">
      {/* Top Brand Bar */}
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <RestoFlowLogo size={40} />
          <div>
            <p className="font-headline text-title-lg text-light-on-surface">
              RestoFlow
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Chi nhánh Quận 1
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-body text-label-md text-light-on-surface">
          <Globe className="w-4 h-4 text-light-primary" />
          VI
        </span>
      </header>

      {/* Recognized Table Card */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <StatusBadge tone="success" dot>
            Đã nhận diện QR bàn
          </StatusBadge>
          <span className="font-mono text-mono-md text-light-on-surface-variant">
            {GUEST_TABLE_INFO.sessionCode}
          </span>
        </div>

        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-xl bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
            <Utensils className="w-7 h-7" />
          </div>
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              {GUEST_TABLE_INFO.tableName}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {GUEST_TABLE_INFO.zone} · Tối đa {GUEST_TABLE_INFO.maxSeats} khách
            </p>
          </div>
        </div>

        <div className="bg-light-surface-container-low rounded-xl px-3.5 py-2.5 flex items-center justify-between text-body-sm">
          <span className="inline-flex items-center gap-2 text-light-on-surface">
            <Users className="w-4 h-4 text-light-primary" />
            Phiên đang mở · {GUEST_TABLE_INFO.peersCount} khách cùng bàn
          </span>
          <span className="font-body text-label-md font-semibold text-light-primary tabular-nums">
            {GUEST_TABLE_INFO.openedAt}
          </span>
        </div>

        <div>
          <label
            htmlFor="guest-display-name"
            className="block font-body text-label-md text-light-on-surface-variant mb-1.5"
          >
            Tên của bạn (để nhóm dễ nhận biết món)
          </label>
          <input
            id="guest-display-name"
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Nhập tên của bạn..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>
      </section>

      {/* Ordering Guide */}
      <section className="flex flex-col gap-2.5">
        <h2 className="font-headline text-title-lg text-light-on-surface">
          Hướng dẫn gọi món tại bàn
        </h2>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3.5 flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="font-body text-title-md text-light-on-surface font-semibold">
              Xem thực đơn &amp; chọn món
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
              Cập nhật trạng thái còn/hết món theo thời gian thực và ghi chú
              khẩu vị riêng.
            </p>
          </div>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3.5 flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-info-container text-on-info-container flex items-center justify-center shrink-0">
            <ChefHat className="w-5 h-5" />
          </div>
          <div>
            <p className="font-body text-title-md text-light-on-surface font-semibold">
              Theo dõi tiến độ chế biến
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
              Đơn được gửi thẳng xuống bếp. Bạn có thể xem thời gian dự kiến của
              từng món.
            </p>
          </div>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3.5 flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-warning-container text-on-warning-container flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <p className="font-body text-title-md text-light-on-surface font-semibold">
              Hỗ trợ nhanh &amp; Thanh toán QR
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
              Gọi nhân viên, hỏi trợ lý AI gợi ý món hoặc thanh toán VietQR ngay
              tại bàn.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTAs */}
      <div className="mt-auto flex flex-col gap-2.5 pt-2">
        <Link
          href={ROUTES.GUEST.MENU}
          className="w-full py-3.5 px-4 rounded-xl bg-light-primary text-light-on-primary font-body text-label-lg font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <span>Tham gia phiên &amp; Xem thực đơn</span>
          <ArrowRight className="w-[18px] h-[18px]" />
        </Link>
        <Link
          href={ROUTES.GUEST.SUPPORT}
          className="w-full py-3 px-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-label-lg font-medium flex items-center justify-center gap-2 hover:bg-light-surface-container-low transition-colors"
        >
          <Headphones className="w-[18px] h-[18px]" />
          <span>Cần hỗ trợ? Gọi nhân viên</span>
        </Link>
      </div>
    </div>
  );
}
