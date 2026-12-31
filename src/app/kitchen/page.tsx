import type { Metadata } from "next";
import { KitchenKdsView } from "@/features/kitchen";

export const metadata: Metadata = {
  title: "Bếp & Pha chế (KDS) — RestoFlow",
};

export default function KitchenPage() {
  return <KitchenKdsView />;
}
