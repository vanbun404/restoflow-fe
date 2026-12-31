import type { Metadata } from "next";
import { AdminStaffView } from "@/features/admin/staff/admin-staff-view";

export const metadata: Metadata = {
  title: "Quản lý người dùng",
};

export default function AdminStaffPage() {
  return <AdminStaffView />;
}
