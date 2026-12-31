import { Suspense } from "react";
import type { Metadata } from "next";
import { StaffOrderView } from "@/features/staff/components/staff-order-view";

export const metadata: Metadata = {
  title: "Phục vụ — Đặt món thay khách",
};

export default function StaffOrderPage() {
  return (
    <Suspense fallback={null}>
      <StaffOrderView />
    </Suspense>
  );
}
