"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  BellRing,
  ConciergeBell,
  LayoutGrid,
  LogOut,
  ShoppingCart,
  Utensils,
} from "lucide-react";
import { RestoFlowLogo } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/features/auth";
import { useStaff } from "../context/staff-provider";

const BOTTOM_TABS = [
  { href: ROUTES.STAFF.DASHBOARD, label: "Tổng quan", icon: LayoutGrid },
  { href: ROUTES.STAFF.TABLES, label: "Sơ đồ bàn", icon: Utensils },
  { href: ROUTES.STAFF.REQUESTS, label: "Yêu cầu", icon: BellRing },
  { href: ROUTES.STAFF.READY, label: "Món chờ", icon: ConciergeBell },
] as const;

export function StaffPhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-light-surface-container-low sm:py-4 sm:px-4 flex justify-center">
      <div className="w-full max-w-[440px] min-h-screen sm:min-h-[calc(100vh-2rem)] bg-light-background text-light-on-background flex flex-col relative sm:rounded-2xl sm:border sm:border-light-outline-variant sm:shadow-lg overflow-x-clip">
        {children}
      </div>
    </div>
  );
}

export function StaffMainChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { pendingRequestCount, readyDishes } = useStaff();

  const staffName = user?.displayName ?? "Minh Anh";

  async function handleLogout() {
    await logout();
    router.push(ROUTES.AUTH.LOGIN);
  }

  return (
    <>
      {/* Sticky Waiter App Header */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-2 sm:rounded-t-2xl">
        <div className="flex items-center gap-2.5 min-w-0">
          <RestoFlowLogo size={36} />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-headline text-title-lg text-light-on-surface">
                RestoFlow
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-body text-label-sm">
                Phục vụ
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">
              {staffName} · Ca tối (17:00 – 22:00)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <Link
            href={ROUTES.STAFF.ORDER}
            aria-label="Đặt món hộ khách"
            title="Đặt món hộ khách"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-light-surface-container-low text-light-primary hover:bg-light-primary-container transition-colors"
          >
            <ShoppingCart className="w-[19px] h-[19px]" />
          </Link>

          <Link
            href={ROUTES.STAFF.REQUESTS}
            aria-label="Yêu cầu hỗ trợ mới"
            title="Yêu cầu hỗ trợ mới"
            className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low transition-colors"
          >
            <Bell className="w-[19px] h-[19px]" />
            {pendingRequestCount > 0 ? (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-on-danger-container text-light-on-primary font-body text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {pendingRequestCount}
              </span>
            ) : null}
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            aria-label="Đăng xuất"
            title="Đăng xuất"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-danger-container hover:text-on-danger-container hover:border-danger-container transition-colors cursor-pointer"
          >
            <LogOut className="w-[17px] h-[17px]" />
          </button>
        </div>
      </header>

      {/* Main Scrollable Area */}
      <main className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4">
        {children}
      </main>

      {/* Sticky 4-Tab Bottom Navigation */}
      <nav
        aria-label="Điều hướng phục vụ"
        className="sticky bottom-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-2 py-1.5 grid grid-cols-4 gap-1 sm:rounded-b-2xl"
      >
        {BOTTOM_TABS.map((tab) => {
          const Icon = tab.icon;
          const active =
            tab.href === ROUTES.STAFF.DASHBOARD
              ? pathname === ROUTES.STAFF.DASHBOARD
              : pathname.startsWith(tab.href);

          const badgeCount =
            tab.href === ROUTES.STAFF.REQUESTS
              ? pendingRequestCount
              : tab.href === ROUTES.STAFF.READY
                ? readyDishes.length
                : 0;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-lg transition-colors ${
                active
                  ? "text-light-primary font-semibold"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {badgeCount > 0 ? (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-body text-[10px] font-semibold flex items-center justify-center tabular-nums">
                    {badgeCount}
                  </span>
                ) : null}
              </div>
              <span className="font-body text-[11px] leading-4">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
