export interface AdminDish {
  id: string;
  sku: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image: string;
  allergens: string[];
  selling: boolean;
  available: boolean;
}
