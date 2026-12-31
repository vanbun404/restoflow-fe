export type StaffTableZone = "t1" | "garden" | "vip";
export type StaffTableZoneFilter = "all" | StaffTableZone;

export type StaffTableStatus = "empty" | "occupied" | "alert" | "checkout";
export type StaffTableStatusFilter = "all" | "empty" | "occupied" | "alert";

export type StaffOrderItemStatus = "ready" | "preparing" | "served";

export interface StaffTableOrderItem {
  id: string;
  name: string;
  qty: number;
  unitPrice: number;
  subtitle: string;
  status: StaffOrderItemStatus;
}

export interface StaffTable {
  id: string;
  name: string;
  zone: StaffTableZone;
  zoneLabel: string;
  seats: number;
  status: StaffTableStatus;
  badgeLabel: string;
  guestCount: number;
  minutesElapsed: number;
  sessionCode?: string;
  openedAt?: string;
  totalAmount: number;
  orderRoundLabel?: string;
  items: StaffTableOrderItem[];
}

export type StaffReadyStation = "hot" | "bar";

export interface StaffReadyDish {
  id: string;
  tableId: string;
  tableName: string;
  dishTitle: string;
  note: string;
  station: StaffReadyStation;
  stationLabel: string;
  waitLabel: string;
  isUrgent: boolean;
}

export type StaffRequestState = "pending" | "progress" | "done";
export type StaffRequestType = "rush" | "call" | "consult" | "other";

export interface StaffSupportRequest {
  id: string;
  tableId: string;
  tableName: string;
  type: StaffRequestType;
  badgeLabel: string;
  timeAgo: string;
  title: string;
  description: string;
  state: StaffRequestState;
  urgent?: boolean;
}

export type StaffMenuCategory = "main" | "appetizer" | "drink";
export type StaffMenuCategoryFilter = "all" | StaffMenuCategory;

export interface StaffMenuDish {
  id: string;
  name: string;
  category: StaffMenuCategory;
  subtitle: string;
  price: number;
  image: string;
}
