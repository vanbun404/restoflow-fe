"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Headphones,
  QrCode,
  ReceiptText,
  UtensilsCrossed,
} from "lucide-react";
import { RestoFlowLogo } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { GUEST_TABLE_INFO } from "../constants/guest.constants";
import { useGuest } from "../context/guest-provider";

const GUEST_BOTTOM_TABS = [
  { href: ROUTES.GUEST.MENU, label: "Thực đơn", icon: UtensilsCrossed },
  { href: ROUTES.GUEST.ORDERS, label: "Đơn hàng", icon: ReceiptText },
  { href: ROUTES.GUEST.AI, label: "Trợ lý AI", icon: Bot },
  { href: ROUTES.GUEST.PAYMENT, label: "Thanh toán", icon: QrCode },
] as const;

export function GuestPhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-light-surface-container-low sm:py-4 sm:px-4 flex justify-center">
      <div className="w-full max-w-[440px] min-h-screen sm:min-h-[calc(100vh-2rem)] bg-light-background text-light-on-background flex flex-col relative sm:rounded-2xl sm:border sm:border-light-outline-variant sm:shadow-lg overflow-x-clip">
        {children}
      </div>
    </div>
  );
}

export function GuestMainHeader({ showAiShortcut = true }: { showAiShortcut?: boolean }) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-2 sm:rounded-t-2xl">
      <div className="flex items-center gap-2.5 min-w-0">
        <RestoFlowLogo size={36} />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-headline text-title-lg text-light-on-surface">
              RestoFlow
            </span>
            <span className="px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-body text-label-sm font-medium">
              {GUEST_TABLE_INFO.tableName}
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant truncate">
            {GUEST_TABLE_INFO.branch} · Phiên {GUEST_TABLE_INFO.sessionCode}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        {showAiShortcut ? (
          <Link
            href={ROUTES.GUEST.AI}
            aria-label="Mở Trợ lý AI"
            title="Trợ lý AI"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-light-surface-container-low text-light-primary hover:bg-light-primary-container transition-colors"
          >
            <Bot className="w-[19px] h-[19px]" />
          </Link>
        ) : null}

        <Link
          href={ROUTES.GUEST.SUPPORT}
          aria-label="Yêu cầu hỗ trợ"
          title="Yêu cầu hỗ trợ"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low transition-colors"
        >
          <Headphones className="w-[19px] h-[19px]" />
        </Link>
      </div>
    </header>
  );
}

export function GuestBottomNav() {
  const pathname = usePathname();
  const { cookingOrderCount } = useGuest();

  return (
    <nav
      aria-label="Điều hướng khách hàng"
      className="sticky bottom-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-2 py-1.5 grid grid-cols-4 gap-1 sm:rounded-b-2xl"
    >
      {GUEST_BOTTOM_TABS.map((tab) => {
        const Icon = tab.icon;
        const active = pathname.startsWith(tab.href);
        const showBadge =
          tab.href === ROUTES.GUEST.ORDERS && cookingOrderCount > 0;

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-lg transition-colors ${
              active
                ? "text-light-primary font-semibold"
                : "text-light-on-surface-variant hover:text-light-on-surface"
            }`}
          >
            <div className="relative">
              <Icon className="w-5 h-5" />
              {showBadge ? (
                <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-on-danger-container text-light-on-primary font-body text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {cookingOrderCount}
                </span>
              ) : null}
            </div>
            <span className="font-body text-[11px] leading-4">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
