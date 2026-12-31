import type { Metadata } from "next";
import { StaffReadyView } from "@/features/staff/components/staff-ready-view";

export const metadata: Metadata = {
  title: "Phục vụ — Món chờ phục vụ",
};

export default function StaffReadyPage() {
  return <StaffReadyView />;
}
