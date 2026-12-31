import type { Metadata } from "next";
import { AdminDashboardView } from "@/features/admin/dashboard/admin-dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard tổng quan",
};

export default function AdminDashboardPage() {
  return <AdminDashboardView />;
}
