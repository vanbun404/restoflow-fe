import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/features/auth";

export const metadata: Metadata = {
  title: "Quên mật khẩu",
  description:
    "Gửi yêu cầu cấp lại mật khẩu tài khoản nhân viên RestoFlow tới Quản trị viên.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
