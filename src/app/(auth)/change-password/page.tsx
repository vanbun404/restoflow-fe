import type { Metadata } from "next";
import { ChangePasswordForm } from "@/features/auth";

export const metadata: Metadata = {
  title: "Đổi mật khẩu lần đầu",
  description:
    "Thay đổi mật khẩu tạm thời do Admin cấp để kích hoạt tài khoản nhân viên RestoFlow.",
};

export default function ChangePasswordPage() {
  return <ChangePasswordForm />;
}
