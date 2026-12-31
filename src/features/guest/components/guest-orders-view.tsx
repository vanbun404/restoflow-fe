"use client";

import Link from "next/link";
import { Clock, CookingPot, Headphones, PlusCircle } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { GUEST_TABLE_INFO } from "../constants/guest.constants";
import { useGuest } from "../context/guest-provider";
import { GuestBottomNav, GuestMainHeader } from "./guest-app-shell";

export function GuestOrdersView() {
  const { orders } = useGuest();

  const totalCount = orders.reduce((sum, o) => sum + o.qty, 0);
  const servedCount = orders
    .filter((o) => o.status === "served")
    .reduce((sum, o) => sum + o.qty, 0);
  const allServed = orders.length > 0 && servedCount === totalCount;

  return (
    <>
      <GuestMainHeader />

      <main className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-md text-light-on-surface">
            Theo dõi đơn hàng
          </h1>
          <span className="font-mono text-mono-md text-light-on-surface-variant">
            {GUEST_TABLE_INFO.orderCode}
          </span>
        </div>

        {/* 3-Step Order Progress Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-headline text-title-md text-light-on-surface">
              <CookingPot className="w-5 h-5 text-light-primary" />
              {allServed ? "Đã phục vụ đủ món" : "Bếp đang chế biến"}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-info-container text-on-info-container font-body text-label-sm font-medium tabular-nums">
              <Clock className="w-3.5 h-3.5" />
              {allServed ? "Hoàn tất" : "~12 phút"}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <div className="h-1.5 rounded-full bg-light-primary" />
              <p className="font-body text-label-sm text-light-primary font-semibold mt-1.5">
                Đã nhận
              </p>
            </div>
            <div>
              <div
                className={`h-1.5 rounded-full ${
                  allServed ? "bg-light-primary" : "bg-info"
                }`}
              />
              <p
                className={`font-body text-label-sm font-semibold mt-1.5 ${
                  allServed ? "text-light-primary" : "text-on-info-container"
                }`}
              >
                Đang nấu
              </p>
            </div>
            <div>
              <div
                className={`h-1.5 rounded-full ${
                  allServed ? "bg-light-primary" : "bg-light-surface-container"
                }`}
              />
              <p
                className={`font-body text-label-sm mt-1.5 ${
                  allServed
                    ? "text-light-primary font-semibold"
                    : "text-light-on-surface-variant"
                }`}
              >
                Hoàn tất
              </p>
            </div>
          </div>

          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            Gửi lúc 18:20 · {servedCount}/{totalCount} món đã lên bàn
          </p>
        </section>

        {/* Per-Dish Status */}
        <section className="flex flex-col gap-2.5">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Trạng thái từng món
          </h2>

          {orders.map((item) => {
            const isServed = item.status === "served";
            return (
              <article
                key={item.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-3 shadow-sm flex items-center gap-3"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0 bg-light-surface-container"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-body text-title-md text-light-on-surface font-semibold leading-snug">
                      {item.qty}x {item.name}
                    </p>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded-full font-body text-[11px] font-medium ${
                        isServed
                          ? "bg-success-container text-on-success-container"
                          : "bg-info-container text-on-info-container"
                      }`}
                    >
                      ● {isServed ? "Đã lên món" : "Đang nấu"}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 truncate">
                    {item.optionSummary}
                  </p>
                  <p
                    className={`font-body text-body-sm mt-1 tabular-nums ${
                      isServed
                        ? "text-light-on-surface-variant"
                        : "text-on-info-container font-medium"
                    }`}
                  >
                    {item.etaLabel}
                  </p>
                </div>
              </article>
            );
          })}
        </section>

        {/* Action Shortcuts */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <Link
            href={ROUTES.GUEST.MENU}
            className="py-3 px-3 rounded-xl bg-light-primary text-light-on-primary font-body text-label-lg font-medium inline-flex items-center justify-center gap-1.5 hover:opacity-90"
          >
            <PlusCircle className="w-[18px] h-[18px]" />
            <span>Gọi thêm món</span>
          </Link>
          <Link
            href={ROUTES.GUEST.SUPPORT}
            className="py-3 px-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-label-lg font-medium inline-flex items-center justify-center gap-1.5 hover:bg-light-surface-container-low"
          >
            <Headphones className="w-[18px] h-[18px]" />
            <span>Yêu cầu hỗ trợ</span>
          </Link>
        </div>
      </main>

      <GuestBottomNav />
    </>
  );
}
