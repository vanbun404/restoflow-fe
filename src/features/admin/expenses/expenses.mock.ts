import type { ExpenseCategory, ExpenseRecord } from "./expenses.types";

export const ADMIN_EXPENSES_ENDPOINTS = {
  LIST: "/api/admin/expenses",
  CREATE: "/api/admin/expenses",
  APPROVE: "/api/admin/expenses/:id/approve",
} as const;

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  "Mặt bằng",
  "Nhân sự",
  "Điện nước & Gas",
  "Bảo trì & Khác",
];

export const INITIAL_EXPENSES: ExpenseRecord[] = [
  {
    id: "1",
    code: "#CP-1208",
    date: "29/12/2026",
    title: "Bảo trì hệ thống hút khói & bếp Á",
    note: "Vệ sinh chụp hút, thay phin lọc định kỳ",
    cat: "Bảo trì & Khác",
    amount: 4200000,
    status: "pending",
  },
  {
    id: "2",
    code: "#CP-1207",
    date: "28/12/2026",
    title: "Thay 4 bình gas công nghiệp 45kg",
    note: "Nhà cung cấp Petrolimex Sài Gòn",
    cat: "Điện nước & Gas",
    amount: 3000000,
    status: "pending",
  },
  {
    id: "3",
    code: "#CP-1206",
    date: "25/12/2026",
    title: "Hóa đơn điện lực EVN tháng 12",
    note: "Công tơ 3 pha khu vực bếp & sảnh lạnh",
    cat: "Điện nước & Gas",
    amount: 14800000,
    status: "paid",
  },
  {
    id: "4",
    code: "#CP-1205",
    date: "20/12/2026",
    title: "Quỹ lương nhân viên & quản lý T12",
    note: "14 nhân sự full-time & part-time",
    cat: "Nhân sự",
    amount: 90000000,
    status: "paid",
  },
  {
    id: "5",
    code: "#CP-1204",
    date: "05/12/2026",
    title: "Tiền thuê mặt bằng chi nhánh Q.1",
    note: "Thanh toán kỳ tháng 12/2026",
    cat: "Mặt bằng",
    amount: 65000000,
    status: "paid",
  },
  {
    id: "6",
    code: "#CP-1203",
    date: "03/12/2026",
    title: "Vật tư tiêu hao & in ấn hóa đơn",
    note: "Giấy in bill nhiệt, khăn lạnh, bao bì",
    cat: "Bảo trì & Khác",
    amount: 5200000,
    status: "paid",
  },
];
