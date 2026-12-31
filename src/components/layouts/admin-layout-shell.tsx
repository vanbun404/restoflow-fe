"use client";

import {
  createContext,
  useContext,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  BarChart3,
  BookOpen,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  QrCode,
  ScrollText,
  Settings,
  Truck,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { RestoFlowLogo } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/features/auth";

interface AdminSidebarContextValue {
  openMobileSidebar: () => void;
}

const AdminSidebarContext = createContext<AdminSidebarContextValue>({
  openMobileSidebar: () => {},
});

export function useAdminSidebar() {
  return useContext(AdminSidebarContext);
}

interface NavItem {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  badge?: number;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const ADMIN_NAV_GROUPS: NavGroup[] = [
  {
    title: "Vận hành & Nhân sự",
    items: [
      {
        label: "Dashboard tổng quan",
        href: ROUTES.ADMIN.DASHBOARD,
        icon: LayoutDashboard,
      },
      {
        label: "Giám sát vận hành",
        href: ROUTES.ADMIN.OPERATIONS,
        icon: Activity,
      },
      {
        label: "Nhân viên",
        href: ROUTES.ADMIN.STAFF,
        icon: Users,
      },
      {
        label: "Bàn & Mã QR",
        href: ROUTES.ADMIN.TABLES,
        icon: QrCode,
      },
    ],
  },
  {
    title: "Thực đơn",
    items: [
      {
        label: "Danh mục & Món ăn",
        href: ROUTES.ADMIN.MENU,
        icon: BookOpen,
      },
      {
        label: "Công thức món",
        href: ROUTES.ADMIN.RECIPES,
        icon: ScrollText,
      },
    ],
  },
  {
    title: "Kho nguyên liệu",
    items: [
      {
        label: "Tổng quan kho",
        href: ROUTES.ADMIN.INVENTORY,
        icon: Package,
        badge: 3,
      },
      {
        label: "Nhập hàng & Kiểm kê",
        href: ROUTES.ADMIN.INVENTORY_OPERATIONS,
        icon: Truck,
      },
    ],
  },
  {
    title: "Tài chính & Hệ thống",
    items: [
      {
        label: "Doanh thu & Lợi nhuận",
        href: ROUTES.ADMIN.FINANCE,
        icon: BarChart3,
      },
      {
        label: "Chi phí vận hành",
        href: ROUTES.ADMIN.EXPENSES,
        icon: Wallet,
      },
      {
        label: "Nhật ký & Cài đặt",
        href: ROUTES.ADMIN.SETTINGS,
        icon: Settings,
      },
    ],
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[parts.length - 2]?.[0] ?? ""}${parts[parts.length - 1]?.[0] ?? ""}`.toUpperCase();
}

export function AdminLayoutShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const displayName = user?.displayName ?? "Nguyễn Minh Tuấn";
  const displaySubtitle = user
    ? `${user.employeeCode} · Chủ quán`
    : "Chủ quán · Chi nhánh Q.1";

  async function handleLogout() {
    await logout();
    router.push(ROUTES.AUTH.LOGIN);
  }

  return (
    <AdminSidebarContext.Provider
      value={{ openMobileSidebar: () => setMobileOpen(true) }}
    >
      <div className="min-h-screen flex bg-light-background text-light-on-background">
        {/* Mobile Sidebar Backdrop */}
        {mobileOpen ? (
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-light-on-surface/30 z-30 lg:hidden"
            aria-hidden="true"
          />
        ) : null}

        {/* Shared Admin Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-[260px] min-h-screen bg-light-surface-container-lowest border-r border-light-outline-variant flex flex-col justify-between transform transition-transform duration-200 ease-out lg:translate-x-0 lg:static shrink-0 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex flex-col overflow-y-auto">
            {/* Brand Header */}
            <div className="px-5 py-5 border-b border-light-outline-variant flex items-center justify-between gap-2">
              <Link
                href={ROUTES.ADMIN.DASHBOARD}
                className="flex items-center gap-3"
              >
                <RestoFlowLogo size={36} />
                <div>
                  <p className="font-headline text-title-lg text-light-on-surface leading-none">
                    RestoFlow
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                    Quản trị chủ quán
                  </p>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Đóng menu"
                className="lg:hidden p-1.5 rounded-lg text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Groups */}
            <nav
              aria-label="Điều hướng quản trị"
              className="px-3 py-4 flex flex-col gap-5"
            >
              {ADMIN_NAV_GROUPS.map((group) => (
                <div key={group.title}>
                  <p className="px-3 mb-1.5 font-body text-label-sm text-light-outline uppercase tracking-wider">
                    {group.title}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            aria-current={isActive ? "page" : undefined}
                            className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg font-body text-label-lg transition-colors ${
                              isActive
                                ? "bg-light-primary-container text-light-on-primary-container font-medium"
                                : "text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface"
                            }`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <Icon className="w-5 h-5 shrink-0" />
                              <span className="truncate">{item.label}</span>
                            </span>
                            {typeof item.badge === "number" ? (
                              <span
                                role="status"
                                className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-danger-container text-on-danger-container font-body text-label-sm tabular-nums shrink-0"
                              >
                                {item.badge}
                              </span>
                            ) : null}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          {/* Owner Profile Footer */}
          <div className="p-4 border-t border-light-outline-variant flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center font-headline text-title-md shrink-0">
                {getInitials(displayName)}
              </div>
              <div className="min-w-0">
                <p className="font-body text-title-md text-light-on-surface truncate">
                  {displayName}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                  {displaySubtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Đăng xuất"
              aria-label="Đăng xuất"
              className="p-2 rounded-lg text-light-on-surface-variant hover:bg-danger-container hover:text-on-danger-container transition-colors shrink-0 cursor-pointer"
            >
              <LogOut className="w-[18px] h-[18px]" />
            </button>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col">{children}</div>
      </div>
    </AdminSidebarContext.Provider>
  );
}

interface AdminPageHeaderProps {
  title: string;
  subtitle: string;
  actions?: ReactNode;
}

export function AdminPageHeader({
  title,
  subtitle,
  actions,
}: AdminPageHeaderProps) {
  const { openMobileSidebar } = useAdminSidebar();

  return (
    <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-4 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={openMobileSidebar}
          aria-label="Mở menu điều hướng"
          className="lg:hidden p-2 rounded-lg border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            {title}
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 flex items-center gap-2">
            <span
              role="status"
              aria-label="Hệ thống trực tuyến"
              className="inline-block w-2 h-2 rounded-full bg-success shrink-0"
            />
            <span>{subtitle}</span>
          </p>
        </div>
      </div>

      {actions ? (
        <div className="flex flex-wrap items-center gap-3">{actions}</div>
      ) : null}
    </header>
  );
}
