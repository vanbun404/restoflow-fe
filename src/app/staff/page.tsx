import type { Metadata } from "next";
import { StaffDashboardView } from "@/features/staff/components/staff-dashboard-view";

export const metadata: Metadata = {
  title: "Phục vụ — Tổng quan ca làm",
};

export default function StaffDashboardPage() {
  return <StaffDashboardView />;
}
