import type { Metadata } from "next";
import { GuestSupportView } from "@/features/guest/components/guest-support-view";

export const metadata: Metadata = {
  title: "Yêu cầu hỗ trợ — RestoFlow",
};

export default function GuestSupportPage() {
  return <GuestSupportView />;
}
