import type { Metadata } from "next";
import { GuestAiView } from "@/features/guest/components/guest-ai-view";

export const metadata: Metadata = {
  title: "Trợ lý AI — RestoFlow",
};

export default function GuestAiPage() {
  return <GuestAiView />;
}
