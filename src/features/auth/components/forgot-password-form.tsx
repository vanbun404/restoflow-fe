"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { requestPasswordResetApi } from "../api/auth.api";
import { validateForgotPasswordForm } from "../schemas/auth.schema";
import { AuthShell } from "./auth-shell";

export function ForgotPasswordForm() {
  const [identifier, setIdentifier] = useState("");
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const validationError = validateForgotPasswordForm({ identifier, note });
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      await requestPasswordResetApi({ identifier, note });
      setIsSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Không thể gửi yêu cầu. Vui lòng thử lại.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthShell subtitle="Khôi phục quyền truy cập">
      <div>
        <Link
          href={ROUTES.AUTH.LOGIN}
          className="inline-flex items-center gap-1.5 font-body text-label-md text-light-on-surface-variant hover:text-light-on-surface mb-3"
        >
          <ArrowLeft className="w-[18px] h-[18px]" />
          Quay lại đăng nhập
        </Link>
        <h1 className="font-headline text-headline-md text-light-on-surface">
          Yêu cầu cấp lại mật khẩu
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant mt-1 text-balance">
          Nhập email hoặc mã nhân viên để gửi thông báo đặt lại mật khẩu tới
          Admin hoặc nhận liên kết qua email nội bộ.
        </p>
      </div>

      {!isSubmitted ? (
        <>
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

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            noValidate
          >
            <div>
              <label
                htmlFor="rec-id"
                className="block font-body text-label-md text-light-on-surface mb-1.5"
              >
                Email hoặc Mã nhân viên
              </label>
              <input
                id="rec-id"
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="VD: minhanh@restoflow.vn hoặc NV-012"
                className="w-full px-3 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>

            <div>
              <label
                htmlFor="rec-note"
                className="block font-body text-label-md text-light-on-surface mb-1.5"
              >
                Ghi chú cho Admin (tùy chọn)
              </label>
              <input
                id="rec-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="VD: Cần cấp lại gấp trước ca tối"
                className="w-full px-3 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg font-medium hover:opacity-90 disabled:opacity-60 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Đang gửi yêu cầu...
                </>
              ) : (
                "Gửi yêu cầu cấp lại mật khẩu"
              )}
            </button>
          </form>
        </>
      ) : (
        <div className="bg-success-container rounded-lg p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-on-success-container">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span className="font-headline text-title-md">
              Đã gửi yêu cầu thành công
            </span>
          </div>
          <p className="font-body text-body-sm text-on-success-container">
            Hệ thống đã gửi thông báo tới Quản trị viên (Admin) và email nội bộ
            của bạn. Vui lòng kiểm tra hộp thư hoặc liên hệ trực tiếp quản lý
            ca.
          </p>
          <Link
            href={ROUTES.AUTH.LOGIN}
            className="mt-2 inline-flex items-center justify-center py-2 px-4 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md font-medium hover:opacity-90 transition-opacity"
          >
            Về trang đăng nhập
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
