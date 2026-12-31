"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Info,
  Loader2,
  Lock,
  LogOut,
  User,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";
import {
  MOCK_STAFF_ACCOUNTS,
  ROLE_LABELS,
  type MockStaffAccount,
} from "../constants/auth.constants";
import { useAuth } from "../hooks/use-auth";
import { validateLoginForm } from "../schemas/auth.schema";
import { AuthShell } from "./auth-shell";
import { AuthToast } from "./auth-toast";

export function LoginForm() {
  const router = useRouter();
  const { user, login, logout } = useAuth();

  const [identifier, setIdentifier] = useState("minhanh@restoflow.vn");
  const [password, setPassword] = useState("RestoFlow@2026");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showDemoAccounts, setShowDemoAccounts] = useState(false);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  function showToast(message: string) {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }

  function applyDemoAccount(account: MockStaffAccount) {
    setIdentifier(account.email);
    setPassword(account.password);
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const validationError = validateLoginForm({
      identifier,
      password,
      rememberMe,
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await login({ identifier, password, rememberMe });

      if (result.requiresPasswordChange) {
        showToast(
          "Tài khoản kích hoạt lần đầu — đang chuyển sang đổi mật khẩu...",
        );
        setTimeout(() => {
          router.push(ROUTES.AUTH.CHANGE_PASSWORD);
        }, 900);
        return;
      }

      showToast(
        `Đăng nhập thành công — ${result.user.displayName} (${ROLE_LABELS[result.user.role]})`,
      );

      if (result.user.role === "owner") {
        setTimeout(() => {
          router.push(ROUTES.ADMIN.DASHBOARD);
        }, 700);
      } else if (result.user.role === "waiter") {
        setTimeout(() => {
          router.push(ROUTES.STAFF.DASHBOARD);
        }, 700);
      } else if (result.user.role === "kitchen") {
        setTimeout(() => {
          router.push(ROUTES.KITCHEN.QUEUE);
        }, 700);
      } else if (result.user.role === "cashier") {
        setTimeout(() => {
          router.push(ROUTES.CASHIER.STATION);
        }, 700);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Không thể đăng nhập. Vui lòng thử lại.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleLogout() {
    await logout();
    showToast("Đã đăng xuất khỏi phiên làm việc.");
  }

  return (
    <>
      <AuthShell
        subtitle="Hệ thống vận hành nhà hàng"
        footer="Cần cấp tài khoản mới? Liên hệ Quản lý chi nhánh hoặc Admin hệ thống."
        belowCard={
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowDemoAccounts((prev) => !prev)}
              className="w-full px-4 py-2.5 flex items-center justify-between text-body-sm text-light-on-surface-variant hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              <span className="font-medium">
                Tài khoản mẫu do Admin cấp (dùng để test giao diện)
              </span>
              {showDemoAccounts ? (
                <ChevronUp className="w-4 h-4 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" />
              )}
            </button>

            {showDemoAccounts ? (
              <div className="px-4 pb-3 pt-1 border-t border-light-outline-variant flex flex-col gap-1.5">
                {MOCK_STAFF_ACCOUNTS.map((account) => (
                  <button
                    key={account.id}
                    type="button"
                    onClick={() => applyDemoAccount(account)}
                    className="w-full text-left px-3 py-2 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container transition-colors flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-mono-md text-light-on-surface font-medium">
                          {account.employeeCode}
                        </span>
                        <span className="text-body-sm text-light-on-surface truncate">
                          {ROLE_LABELS[account.role]}
                        </span>
                        {account.mustChangePassword ? (
                          <span className="px-1.5 py-0.5 rounded bg-warning-container text-on-warning-container text-[11px] font-medium">
                            Lần đầu
                          </span>
                        ) : null}
                        {!account.active ? (
                          <span className="px-1.5 py-0.5 rounded bg-danger-container text-on-danger-container text-[11px] font-medium">
                            Đã khóa
                          </span>
                        ) : null}
                      </div>
                      <p className="text-body-sm text-light-on-surface-variant truncate">
                        {account.email} · {account.password}
                      </p>
                    </div>
                    <span className="text-label-sm text-light-primary shrink-0">
                      Điền
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        }
      >
        <div>
          <h1 className="font-headline text-headline-md text-light-on-surface">
            Đăng nhập nhân viên
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            Sử dụng tài khoản và mật khẩu do Admin cấp để truy cập ca làm việc.
          </p>
        </div>

        {/* Admin-provisioned Notice */}
        <div className="bg-info-container rounded-lg p-3 flex items-start gap-2.5">
          <Info className="w-[18px] h-[18px] text-on-info-container shrink-0 mt-0.5" />
          <p className="font-body text-body-sm text-on-info-container">
            Không áp dụng đăng ký tự do. Khách hàng dùng bữa vui lòng quét mã QR
            tại bàn, không cần đăng nhập.
          </p>
        </div>

        {/* Active Mock Session Banner (khi đã đăng nhập thành công trong giai đoạn phác thảo UI) */}
        {user && !user.mustChangePassword ? (
          <div className="bg-success-container rounded-lg p-3.5 flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5 min-w-0">
              <CheckCircle2 className="w-5 h-5 text-on-success-container shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="font-body text-label-md text-on-success-container font-semibold">
                  Đang đăng nhập: {user.displayName}
                </p>
                <p className="font-body text-body-sm text-on-success-container mt-0.5">
                  <span className="font-mono">{user.employeeCode}</span> ·{" "}
                  {ROLE_LABELS[user.role]}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-light-surface-container-lowest text-light-on-surface text-label-sm hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Đăng xuất
            </button>
          </div>
        ) : null}

        {/* Error Banner */}
        {error ? (
          <div
            role="alert"
            className="bg-danger-container rounded-lg p-3 flex items-start gap-2.5"
          >
            <AlertCircle className="w-[18px] h-[18px] text-on-danger-container shrink-0 mt-0.5" />
            <p className="font-body text-body-sm text-on-danger-container">
              {error}
            </p>
          </div>
        ) : null}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div>
            <label
              htmlFor="login-id"
              className="block font-body text-label-md text-light-on-surface mb-1.5"
            >
              Email hoặc Mã nhân viên
            </label>
            <div className="relative">
              <User className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-id"
                type="text"
                autoComplete="username"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="VD: minhanh@restoflow.vn hoặc NV-012"
                className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="login-pass"
                className="block font-body text-label-md text-light-on-surface"
              >
                Mật khẩu
              </label>
              <Link
                href={ROUTES.AUTH.FORGOT_PASSWORD}
                className="font-body text-label-sm text-light-primary hover:underline"
              >
                Quên mật khẩu?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-pass"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu do Admin cấp"
                className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-[18px] h-[18px]" />
                ) : (
                  <Eye className="w-[18px] h-[18px]" />
                )}
              </button>
            </div>
          </div>

          <label className="inline-flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-light-outline-variant accent-light-primary"
            />
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Ghi nhớ phiên làm việc trên thiết bị này
            </span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg font-medium hover:opacity-90 disabled:opacity-60 transition-opacity mt-1 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Đang xác thực...
              </>
            ) : (
              "Đăng nhập"
            )}
          </button>
        </form>

        <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between text-body-sm">
          <span className="text-light-on-surface-variant">
            Đăng nhập lần đầu?
          </span>
          <Link
            href={ROUTES.AUTH.CHANGE_PASSWORD}
            className="text-light-primary font-medium hover:underline"
          >
            Đổi mật khẩu tạm thời
          </Link>
        </div>
      </AuthShell>

      <AuthToast message={toastMessage} />
    </>
  );
}
