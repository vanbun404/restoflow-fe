import type { ReactNode } from "react";
import { AdminLayoutShell } from "@/components/layouts/admin-layout-shell";

export default function AdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <AdminLayoutShell>{children}</AdminLayoutShell>;
}
