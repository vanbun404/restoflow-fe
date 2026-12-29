import type { Metadata } from "next";
import { LoginForm } from "@/features/auth";

export const metadata: Metadata = {
  title: "Đăng nhập nhân viên",
  description:
    "Đăng nhập hệ thống vận hành nhà hàng RestoFlow bằng tài khoản do Admin cấp.",
};

export default function LoginPage() {
  return <LoginForm />;
}
