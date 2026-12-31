import type { ReactNode } from "react";
import { StaffPhoneFrame } from "@/features/staff/components/staff-app-shell";
import { StaffProvider } from "@/features/staff/context/staff-provider";

export default function StaffLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <StaffProvider>
      <StaffPhoneFrame>{children}</StaffPhoneFrame>
    </StaffProvider>
  );
}
