export interface RecipeIngredientLine {
  sku: string;
  name: string;
  qty: number;
  unit: string;
  unitPrice: number; // VNĐ per base unit (g / ml / ổ)
  unitLabel: string;
  stock: string;
}

export interface RecipeDish {
  id: string;
  sku: string;
  name: string;
  category: string;
  sellPrice: number;
  image: string;
  autoDeduct: boolean;
  ingredients: RecipeIngredientLine[];
}
