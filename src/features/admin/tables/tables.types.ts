export type TableZone = "Khu A" | "Khu B" | "Sân vườn";

export interface AdminTableRecord {
  id: string;
  name: string;
  zone: TableZone;
  seats: number;
  qrCode: string;
  qrUrl: string;
  status: "active" | "disabled";
}
