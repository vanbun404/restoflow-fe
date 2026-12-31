import type { Metadata } from "next";
import { StaffRequestsView } from "@/features/staff/components/staff-requests-view";

export const metadata: Metadata = {
  title: "Phục vụ — Yêu cầu hỗ trợ",
};

export default function StaffRequestsPage() {
  return <StaffRequestsView />;
}
