"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "../hooks/use-auth";
import { validateChangePasswordForm } from "../schemas/auth.schema";
import { checkPasswordRules } from "../utils/auth.utils";
import { AuthShell } from "./auth-shell";
import { AuthToast } from "./auth-toast";

export function ChangePasswordForm() {
  const router = useRouter();
  const { user, changePassword } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("Temp@1234");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rules = checkPasswordRules(newPassword);
  const displayEmployeeCode = user?.employeeCode ?? "NV-025";

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const payload = {
      identifier: displayEmployeeCode,
      currentPassword,
      newPassword,
      confirmPassword,
    };

    const validationError = validateChangePasswordForm(payload);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      await changePassword(payload);
      setToastMessage("Đã cập nhật mật khẩu mới thành công");
      toastTimerRef.current = setTimeout(() => {
        router.push(ROUTES.AUTH.LOGIN);
      }, 1500);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Không thể cập nhật mật khẩu. Vui lòng thử lại.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <AuthShell subtitle="Bảo mật tài khoản nhân viên">
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-body text-label-sm font-medium">
            Kích hoạt lần đầu
          </span>
          <span className="font-mono text-mono-md text-light-on-surface-variant">
            {displayEmployeeCode}
          </span>
        </div>

        <div>
          <h1 className="font-headline text-headline-md text-light-on-surface">
            Đổi mật khẩu mới
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            Vui lòng thay đổi mật khẩu tạm thời do Admin cấp để bảo vệ tài khoản
            của bạn.
          </p>
        </div>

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

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div>
            <label
              htmlFor="old-pass"
              className="block font-body text-label-md text-light-on-surface mb-1.5"
            >
              Mật khẩu tạm thời (Admin cấp)
            </label>
            <div className="relative">
              <input
                id="old-pass"
                type={showCurrent ? "text" : "password"}
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3 pr-10 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((prev) => !prev)}
                aria-label={showCurrent ? "Ẩn mật khẩu tạm thời" : "Hiện mật khẩu tạm thời"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                {showCurrent ? (
                  <EyeOff className="w-[18px] h-[18px]" />
                ) : (
                  <Eye className="w-[18px] h-[18px]" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="new-pass"
              className="block font-body text-label-md text-light-on-surface mb-1.5"
            >
              Mật khẩu mới
            </label>
            <div className="relative">
              <input
                id="new-pass"
                type={showNew ? "text" : "password"}
                autoComplete="new-password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Nhập mật khẩu mới"
                className="w-full px-3 pr-10 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
              <button
                type="button"
                onClick={() => setShowNew((prev) => !prev)}
                aria-label={showNew ? "Ẩn mật khẩu mới" : "Hiện mật khẩu mới"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                {showNew ? (
                  <EyeOff className="w-[18px] h-[18px]" />
                ) : (
                  <Eye className="w-[18px] h-[18px]" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="confirm-pass"
              className="block font-body text-label-md text-light-on-surface mb-1.5"
            >
              Xác nhận mật khẩu mới
            </label>
            <div className="relative">
              <input
                id="confirm-pass"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Nhập lại mật khẩu mới"
                className="w-full px-3 pr-10 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-label={
                  showConfirm
                    ? "Ẩn xác nhận mật khẩu mới"
                    : "Hiện xác nhận mật khẩu mới"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                {showConfirm ? (
                  <EyeOff className="w-[18px] h-[18px]" />
                ) : (
                  <Eye className="w-[18px] h-[18px]" />
                )}
              </button>
            </div>
          </div>

          {/* Password Rules */}
          <div className="bg-light-surface-container-low rounded-lg p-3 flex flex-col gap-1.5">
            <p className="font-body text-label-sm text-light-on-surface font-medium">
              Yêu cầu mật khẩu:
            </p>
            <div
              className={`flex items-center gap-2 font-body text-body-sm ${
                rules.minLength
                  ? "text-light-primary font-medium"
                  : "text-light-on-surface-variant"
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 shrink-0 ${
                  rules.minLength
                    ? "text-light-primary"
                    : "text-light-outline"
                }`}
              />
              Tối thiểu 8 ký tự
            </div>
            <div
              className={`flex items-center gap-2 font-body text-body-sm ${
                rules.hasUpperAndNumber
                  ? "text-light-primary font-medium"
                  : "text-light-on-surface-variant"
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 shrink-0 ${
                  rules.hasUpperAndNumber
                    ? "text-light-primary"
                    : "text-light-outline"
                }`}
              />
              Bao gồm ít nhất 1 chữ hoa và 1 chữ số
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg font-medium hover:opacity-90 disabled:opacity-60 transition-opacity mt-1 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Đang lưu mật khẩu...
              </>
            ) : (
              "Lưu mật khẩu & Tiếp tục"
            )}
          </button>
        </form>

        <div className="pt-3 border-t border-light-outline-variant text-center">
          <Link
            href={ROUTES.AUTH.LOGIN}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"
          >
            Quay lại trang đăng nhập
          </Link>
        </div>
      </AuthShell>

      <AuthToast message={toastMessage} />
    </>
  );
}
