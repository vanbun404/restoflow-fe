import type { Metadata } from "next";
import { GuestQrEntryView } from "@/features/guest/components/guest-qr-entry-view";

export const metadata: Metadata = {
  title: "RestoFlow — Quét QR gọi món tại bàn",
};

export default function GuestQrEntryPage() {
  return <GuestQrEntryView />;
}
