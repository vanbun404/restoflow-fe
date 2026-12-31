import type { AdminTableRecord, TableZone } from "./tables.types";

export const ADMIN_TABLES_ENDPOINTS = {
  LIST: "/api/admin/tables",
  CREATE: "/api/admin/tables",
  UPDATE: "/api/admin/tables/:id",
  ROTATE_QR: "/api/admin/tables/:id/qr/rotate",
} as const;

export const INITIAL_ADMIN_TABLES: AdminTableRecord[] = [
  {
    id: "tbl-01",
    name: "Bàn 01",
    zone: "Khu A",
    seats: 4,
    qrCode: "QR-B01-8F2A",
    qrUrl: "restoflow.vn/t/b01-8f2a",
    status: "active",
  },
  {
    id: "tbl-02",
    name: "Bàn 02",
    zone: "Khu A",
    seats: 4,
    qrCode: "QR-B02-4C9E",
    qrUrl: "restoflow.vn/t/b02-4c9e",
    status: "active",
  },
  {
    id: "tbl-05",
    name: "Bàn 05",
    zone: "Khu B",
    seats: 6,
    qrCode: "QR-B05-9A1D",
    qrUrl: "restoflow.vn/t/b05-9a1d",
    status: "active",
  },
  {
    id: "tbl-08",
    name: "Bàn 08",
    zone: "Khu B",
    seats: 4,
    qrCode: "QR-B08-2E7B",
    qrUrl: "restoflow.vn/t/b08-2e7b",
    status: "active",
  },
  {
    id: "tbl-15",
    name: "Bàn 15",
    zone: "Sân vườn",
    seats: 2,
    qrCode: "QR-B15-6K3M",
    qrUrl: "restoflow.vn/t/b15-6k3m",
    status: "active",
  },
  {
    id: "tbl-23",
    name: "Bàn 23",
    zone: "Sân vườn",
    seats: 4,
    qrCode: "QR-B23-0P9W",
    qrUrl: "restoflow.vn/t/b23-0p9w",
    status: "disabled",
  },
];

export const TABLE_ZONES: TableZone[] = ["Khu A", "Khu B", "Sân vườn"];
