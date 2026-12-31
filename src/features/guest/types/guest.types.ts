export type GuestDishCategory = "main" | "appetizer" | "drink";
export type GuestDishCategoryFilter = "all" | GuestDishCategory;

export interface DishOptionChoice {
  id: string;
  label: string;
  extraPrice: number;
}

export interface GuestDish {
  id: string;
  name: string;
  category: GuestDishCategory;
  shortDesc: string;
  fullDesc: string;
  price: number;
  image: string;
  available: boolean;
  prepTimeLabel: string;
  isBestSeller?: boolean;
  isSpicy?: boolean;
  ingredients: string[];
  requiredOptionTitle?: string;
  requiredOptions?: DishOptionChoice[];
  addons?: DishOptionChoice[];
  quickNotes?: string[];
}

export interface GuestCartItem {
  id: string;
  dishId: string;
  name: string;
  image: string;
  unitPrice: number;
  qty: number;
  optionSummary: string;
  addedBy: string;
}

export type GuestOrderItemStatus = "served" | "cooking" | "received";

export interface GuestOrderItem {
  id: string;
  dishId: string;
  name: string;
  image: string;
  qty: number;
  unitPrice: number;
  optionSummary: string;
  status: GuestOrderItemStatus;
  etaLabel: string;
}

export type GuestSupportType = "call" | "rush" | "cancel";

export interface GuestSupportLog {
  id: string;
  type: GuestSupportType;
  typeLabel: string;
  title: string;
  time: string;
  statusLabel: string;
  done: boolean;
}

export interface GuestAiMessage {
  id: string;
  sender: "ai" | "guest";
  text: string;
  recommendedDishId?: string;
  showOrderEta?: boolean;
}

export type GuestPaymentMethod = "vietqr" | "cash";
export type GuestPaymentResultStatus =
  | "success"
  | "pending_cash"
  | "reconcile"
  | "failed";
