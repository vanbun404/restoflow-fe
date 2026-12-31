import type { Metadata } from "next";
import { AdminRecipesView } from "@/features/admin/recipes/admin-recipes-view";

export const metadata: Metadata = {
  title: "Công thức món & Định lượng",
};

export default function AdminRecipesPage() {
  return <AdminRecipesView />;
}
