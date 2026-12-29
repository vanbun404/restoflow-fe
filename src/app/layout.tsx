import type { ReactNode } from "react";
import type { Metadata } from "next";
import {
  Be_Vietnam_Pro,
  Fragment_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { AuthProvider } from "@/providers/auth-provider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700"],
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const fragmentMono = Fragment_Mono({
  variable: "--font-fragment-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: {
    default: "RestoFlow — Hệ thống vận hành nhà hàng",
    template: "%s — RestoFlow",
  },
  description:
    "Nền tảng vận hành nhà hàng thông minh: gọi món QR, bếp realtime, quản lý kho theo công thức, thanh toán và trợ lý AI.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="vi"
      className={`${plusJakartaSans.variable} ${beVietnamPro.variable} ${fragmentMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-light-background text-light-on-background font-body">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
