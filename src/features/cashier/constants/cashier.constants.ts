import type {
  CashierShiftSummary,
  PaidInvoiceRecord,
  PaymentMethod,
  PaymentMethodFilter,
  PendingInvoice,
  ReconcileException,
} from "../types/cashier.types";

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  cash: "Tiền mặt",
  qr: "Chuyển khoản QR",
};

export const PAYMENT_FILTER_OPTIONS: {
  key: PaymentMethodFilter;
  label: string;
}[] = [
  { key: "all", label: "Tất cả" },
  { key: "cash", label: "Tiền mặt" },
  { key: "qr", label: "Chuyển khoản" },
];

export const INITIAL_PENDING_INVOICES: PendingInvoice[] = [
  {
    id: "inv-2048",
    code: "#HD-2048",
    tableName: "Bàn 05",
    sessionCode: "#RF-1038",
    openedAt: "18:10",
    waiterName: "Minh Anh",
    method: "cash",
    statusLabel: "Chờ thu tiền · 2p",
    statusTone: "warning",
    items: [
      { name: "Gỏi ngó sen tôm thịt", qty: 1, unitPrice: 115000 },
      { name: "Trà đào cam sả", qty: 3, unitPrice: 50000 },
      { name: "Cà phê sữa đá", qty: 1, unitPrice: 45000 },
    ],
    total: 310000,
  },
  {
    id: "inv-2047",
    code: "#HD-2047",
    tableName: "Bàn 12",
    sessionCode: "#RF-1035",
    openedAt: "17:45",
    waiterName: "Gia Huy",
    method: "qr",
    statusLabel: "Đang xác minh",
    statusTone: "info",
    items: [
      { name: "Lẩu Thái hải sản (Nồi lớn)", qty: 1, unitPrice: 360000 },
      { name: "Bò bít tết sốt tiêu đen", qty: 2, unitPrice: 215000 },
      { name: "Trà đào cam sả", qty: 2, unitPrice: 50000 },
    ],
    total: 890000,
    qrTxCode: "RF261228-99412",
    qrReceivedAt: "19:06:24",
    qrVerified: true,
  },
  {
    id: "inv-2046",
    code: "#HD-2046",
    tableName: "Bàn 08",
    sessionCode: "#RF-1033",
    openedAt: "17:55",
    waiterName: "Minh Anh",
    method: "qr",
    statusLabel: "Khớp tự động",
    statusTone: "success",
    items: [
      { name: "Bò bít tết sốt tiêu đen", qty: 2, unitPrice: 215000 },
      { name: "Gỏi ngó sen tôm thịt", qty: 1, unitPrice: 115000 },
      { name: "Khoai tây nghiền bơ tỏi", qty: 2, unitPrice: 50000 },
    ],
    total: 645000,
    qrTxCode: "RF261228-99387",
    qrReceivedAt: "19:03:11",
    qrVerified: true,
  },
  {
    id: "inv-2045",
    code: "#HD-2045",
    tableName: "VIP 01",
    sessionCode: "#RF-1029",
    openedAt: "17:20",
    waiterName: "Hoàng Yến",
    method: "cash",
    statusLabel: "Chờ thu tiền · 5p",
    statusTone: "warning",
    items: [
      { name: "Lẩu Thái hải sản (Nồi lớn)", qty: 2, unitPrice: 360000 },
      { name: "Bò bít tết sốt tiêu đen", qty: 4, unitPrice: 215000 },
      { name: "Gỏi ngó sen tôm thịt", qty: 3, unitPrice: 115000 },
      { name: "Trà đào cam sả", qty: 6, unitPrice: 50000 },
      { name: "Khoai tây nghiền bơ tỏi", qty: 5, unitPrice: 45000 },
    ],
    total: 2450000,
  },
];

export const INITIAL_PAID_INVOICES: PaidInvoiceRecord[] = [
  {
    id: "paid-2044",
    code: "#HD-2044",
    tableName: "Bàn 02",
    paidAt: "18:54",
    method: "qr",
    total: 520000,
    statusLabel: "Đã thanh toán",
  },
  {
    id: "paid-2043",
    code: "#HD-2043",
    tableName: "Bàn 09",
    paidAt: "18:42",
    method: "cash",
    total: 420000,
    statusLabel: "Đã thanh toán",
  },
  {
    id: "paid-2042",
    code: "#HD-2042",
    tableName: "VIP 02",
    paidAt: "18:25",
    method: "qr",
    total: 1840000,
    statusLabel: "Đã thanh toán",
  },
];

export const INITIAL_RECONCILE_EXCEPTIONS: ReconcileException[] = [
  {
    id: "rec-2039",
    invoiceCode: "#HD-2039",
    tableName: "Bàn 04",
    badgeLabel: "Thiếu 15.000 đ",
    badgeTone: "danger",
    description:
      "Hóa đơn 465.000 đ — Khách chuyển khoản 450.000 đ qua VietQR",
    actionLabel: "Thu bù tiền mặt",
    actionStyle: "primary",
    extraCashAmount: 15000,
    resolved: false,
    resolvedText: "Đã ghi nhận thu bổ sung 15.000 đ tiền mặt",
  },
  {
    id: "rec-2034",
    invoiceCode: "#HD-2034",
    tableName: "Bàn 07",
    badgeLabel: "Tiền về chậm (4p)",
    badgeTone: "warning",
    description:
      "Hóa đơn 780.000 đ — Đã nhận tin nhắn biến động số dư lúc 18:19",
    actionLabel: "Xác nhận khớp",
    actionStyle: "success",
    resolved: false,
    resolvedText: "Đã đối soát khớp giao dịch #HD-2034",
  },
];

export const INITIAL_SHIFT_SUMMARY: CashierShiftSummary = {
  openingCash: 2000000,
  cashRevenue: 6420000,
  qrRevenue: 8430000,
  txCount: 28,
  openedAt: "17:00",
  isClosed: false,
};

/** Sinh 3 mệnh giá gợi ý nhanh thông minh dựa trên số tiền cần thu */
export function buildQuickCashOptions(dueAmount: number): number[] {
  const candidates = new Set<number>([dueAmount]);
  const roundUp50k = Math.ceil(dueAmount / 50000) * 50000;
  if (roundUp50k > dueAmount) candidates.add(roundUp50k);

  const stepValues = [
    200000, 350000, 500000, 1000000, 2000000, 2500000, 3000000,
  ];
  for (const val of stepValues) {
    if (candidates.size >= 3) break;
    if (val > dueAmount) candidates.add(val);
  }

  return Array.from(candidates)
    .sort((a, b) => a - b)
    .slice(0, 3);
}
