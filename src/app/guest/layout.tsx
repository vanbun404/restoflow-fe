import type { ReactNode } from "react";
import { GuestPhoneFrame } from "@/features/guest/components/guest-app-shell";
import { GuestProvider } from "@/features/guest/context/guest-provider";

export default function GuestLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <GuestProvider>
      <GuestPhoneFrame>{children}</GuestPhoneFrame>
    </GuestProvider>
  );
}
