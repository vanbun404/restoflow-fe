export type TableLiveStatus = "empty" | "occupied" | "checkout" | "cleaning";
export type TableZoneFilter = "all" | "A" | "B";

export interface LiveTableCard {
  id: string;
  name: string;
  zone: "A" | "B";
  status: TableLiveStatus;
  statusLabel: string;
  primaryInfo: string;
  secondaryInfo: string;
  secondaryTone?: "default" | "primary" | "warning" | "danger";
}
