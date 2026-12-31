import type { Metadata } from "next";
import { GuestConfirmView } from "@/features/guest/components/guest-confirm-view";

export const metadata: Metadata = {
  title: "Xác nhận đặt món — RestoFlow",
};

export default function GuestConfirmPage() {
  return <GuestConfirmView />;
}
