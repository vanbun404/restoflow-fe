import type { Metadata } from "next";
import { CashierPosView } from "@/features/cashier";

export const metadata: Metadata = {
  title: "Thu ngân (POS) — RestoFlow",
};

export default function CashierPage() {
  return <CashierPosView />;
}
