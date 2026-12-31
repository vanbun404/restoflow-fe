import type {
  GuestAiMessage,
  GuestCartItem,
  GuestDish,
  GuestDishCategoryFilter,
  GuestOrderItem,
  GuestSupportLog,
  GuestSupportType,
} from "../types/guest.types";

export const GUEST_TABLE_INFO = {
  tableName: "Bàn 08",
  zone: "Khu vực Sân vườn",
  branch: "Chi nhánh Q.1",
  maxSeats: 6,
  sessionCode: "#RF-1042",
  orderCode: "#ORD-1045",
  invoiceCode: "#INV-1042",
  openedAt: "18:15",
  peersCount: 3,
} as const;

export const GUEST_CATEGORY_TABS: {
  key: GuestDishCategoryFilter;
  label: string;
}[] = [
  { key: "all", label: "Tất cả" },
  { key: "main", label: "Món chính" },
  { key: "appetizer", label: "Khai vị" },
  { key: "drink", label: "Đồ uống" },
];

export const GUEST_DISHES: GuestDish[] = [
  {
    id: "bo-bit-tet",
    name: "Bò bít tết sốt tiêu đen",
    category: "main",
    shortDesc: "Thăn bò Úc áp chảo, sốt tiêu đen, khoai tây nghiền.",
    fullDesc:
      "Thăn ngoại bò Úc áp chảo giữ trọn vị ngọt, phủ sốt tiêu đen Phú Quốc thơm nồng, ăn kèm khoai tây nghiền và rau củ nướng.",
    price: 245000,
    image: "/images/dishes/dish-1.png",
    available: true,
    prepTimeLabel: "15–20 phút",
    isBestSeller: true,
    isSpicy: false,
    ingredients: [
      "Thăn bò Úc 220g",
      "Tiêu đen Phú Quốc",
      "Khoai tây nghiền",
      "Bơ lạt & Măng tây",
    ],
    requiredOptionTitle: "Độ chín thịt bò",
    requiredOptions: [
      { id: "mr", label: "Tái vừa (Medium Rare)", extraPrice: 0 },
      { id: "m", label: "Chín vừa (Medium)", extraPrice: 0 },
      { id: "wd", label: "Chín kỹ (Well Done)", extraPrice: 0 },
    ],
    addons: [
      { id: "egg", label: "Thêm trứng ốp la", extraPrice: 15000 },
      { id: "sauce", label: "Thêm chén sốt tiêu đen", extraPrice: 15000 },
    ],
    quickNotes: ["Ít tiêu", "Để riêng sốt", "Không hành"],
  },
  {
    id: "lau-thai-tomyum",
    name: "Lẩu Thái Tomyum hải sản",
    category: "main",
    shortDesc: "Tôm sú, mực tươi, nghêu, nấm kim châm và bún tươi.",
    fullDesc:
      "Nước dùng Tomyum chua cay đậm đà nấu từ sả, lá chanh Thái và nước cốt dừa, đi kèm khay hải sản tươi sống và rau nấm.",
    price: 389000,
    image: "/images/dishes/dish-2.png",
    available: true,
    prepTimeLabel: "18–22 phút",
    isBestSeller: true,
    isSpicy: true,
    ingredients: [
      "Tôm sú tươi",
      "Mực ống & Nghêu",
      "Nước dùng Tomyum",
      "Rau muống & Nấm kim châm",
    ],
    requiredOptionTitle: "Mức độ cay",
    requiredOptions: [
      { id: "mild", label: "Ít cay", extraPrice: 0 },
      { id: "medium", label: "Cay vừa (Chuẩn vị)", extraPrice: 0 },
      { id: "hot", label: "Cay nồng", extraPrice: 0 },
    ],
    addons: [
      { id: "beef", label: "Thêm đĩa bò Mỹ nhúng", extraPrice: 65000 },
      { id: "noodle", label: "Thêm bún tươi", extraPrice: 15000 },
    ],
    quickNotes: ["Không ngò gai", "Ít dầu", "Nước lẩu đậm"],
  },
  {
    id: "goi-ngo-sen",
    name: "Gỏi ngó sen tôm thịt",
    category: "appetizer",
    shortDesc: "Ngó sen giòn, tôm sú luộc, ba chỉ và nước mắm chua ngọt.",
    fullDesc:
      "Ngó sen non giòn sật trộn cùng tôm sú tươi, thịt ba chỉ luộc, đậu phộng rang và nước mắm tỏi ớt chua ngọt.",
    price: 125000,
    image: "/images/dishes/dish-3.png",
    available: false,
    prepTimeLabel: "8–10 phút",
    isSpicy: false,
    ingredients: ["Ngó sen tươi", "Tôm sú", "Thịt ba chỉ", "Đậu phộng rang"],
    quickNotes: ["Không đậu phộng", "Nước mắm để riêng"],
  },
  {
    id: "khoai-tay-bo-toi",
    name: "Khoai tây chiên bơ tỏi",
    category: "appetizer",
    shortDesc: "Khoai tây chiên giòn xóc bơ tỏi thơm lừng, kèm sốt mayo.",
    fullDesc:
      "Khoai tây cắt múi chiên vàng giòn bên ngoài, mềm bùi bên trong, xóc cùng bơ lạt và tỏi phi thơm lừng.",
    price: 65000,
    image: "/images/dishes/dish-4.png",
    available: true,
    prepTimeLabel: "6–8 phút",
    isSpicy: false,
    ingredients: ["Khoai tây Đà Lạt", "Bơ lạt", "Tỏi phi", "Sốt mayonnaise"],
    addons: [{ id: "cheese", label: "Thêm sốt phô mai", extraPrice: 12000 }],
    quickNotes: ["Để riêng sốt", "Chiên giòn kỹ", "Ít muối"],
  },
  {
    id: "tra-dao-cam-sa",
    name: "Trà đào cam sả",
    category: "drink",
    shortDesc: "Trà đen ủ lạnh, đào ngâm giòn, cam vàng và hương sả tươi.",
    fullDesc:
      "Thức uống giải nhiệt kết hợp trà đen thanh mát, lát đào ngâm giòn ngọt và hương sả cam tươi tự nhiên.",
    price: 49000,
    image: "/images/dishes/dish-5.png",
    available: true,
    prepTimeLabel: "3–5 phút",
    isSpicy: false,
    ingredients: ["Trà đen", "Đào ngâm", "Cam vàng", "Sả tươi"],
    requiredOptionTitle: "Mức đá",
    requiredOptions: [
      { id: "less-ice", label: "Ít đá", extraPrice: 0 },
      { id: "normal-ice", label: "Đá vừa", extraPrice: 0 },
    ],
    addons: [{ id: "extra-peach", label: "Thêm 2 miếng đào", extraPrice: 10000 }],
    quickNotes: ["Ít ngọt", "Không sả"],
  },
  {
    id: "ca-phe-sua-da",
    name: "Cà phê sữa đá Sài Gòn",
    category: "drink",
    shortDesc: "Cà phê phin đậm đà pha cùng sữa đặc truyền thống.",
    fullDesc:
      "Cà phê Robusta rang mộc pha phin nguyên chất hòa quyện cùng sữa đặc béo ngậy, phục vụ kèm đá viên.",
    price: 39000,
    image: "/images/dishes/dish-6.png",
    available: true,
    prepTimeLabel: "3–5 phút",
    isSpicy: false,
    ingredients: ["Cà phê phin Robusta", "Sữa đặc có đường"],
    requiredOptionTitle: "Độ ngọt",
    requiredOptions: [
      { id: "normal", label: "Vừa vị", extraPrice: 0 },
      { id: "less-sweet", label: "Ít sữa", extraPrice: 0 },
    ],
    quickNotes: ["Ít đá", "Nhiều sữa"],
  },
];

export const INITIAL_GUEST_CART: GuestCartItem[] = [
  {
    id: "c-1",
    dishId: "bo-bit-tet",
    name: "Bò bít tết sốt tiêu đen",
    image: "/images/dishes/dish-1.png",
    unitPrice: 260000,
    qty: 1,
    optionSummary: "Tái vừa · Thêm trứng ốp la",
    addedBy: "Minh Anh",
  },
  {
    id: "c-2",
    dishId: "khoai-tay-bo-toi",
    name: "Khoai tây chiên bơ tỏi",
    image: "/images/dishes/dish-4.png",
    unitPrice: 65000,
    qty: 1,
    optionSummary: "Để riêng sốt · Minh Anh",
    addedBy: "Minh Anh",
  },
  {
    id: "c-3",
    dishId: "tra-dao-cam-sa",
    name: "Trà đào cam sả",
    image: "/images/dishes/dish-5.png",
    unitPrice: 49000,
    qty: 2,
    optionSummary: "Ít đá · Hoàng Nam",
    addedBy: "Hoàng Nam",
  },
];

export const INITIAL_GUEST_ORDERS: GuestOrderItem[] = [
  {
    id: "o-1",
    dishId: "tra-dao-cam-sa",
    name: "Trà đào cam sả",
    image: "/images/dishes/dish-5.png",
    qty: 2,
    unitPrice: 49000,
    optionSummary: "Ít đá · Hoàng Nam",
    status: "served",
    etaLabel: "Phục vụ lúc 18:24",
  },
  {
    id: "o-2",
    dishId: "khoai-tay-bo-toi",
    name: "Khoai tây chiên bơ tỏi",
    image: "/images/dishes/dish-4.png",
    qty: 1,
    unitPrice: 65000,
    optionSummary: "Để riêng sốt · Minh Anh",
    status: "cooking",
    etaLabel: "Dự kiến lên món: ~4 phút",
  },
  {
    id: "o-3",
    dishId: "bo-bit-tet",
    name: "Bò bít tết sốt tiêu đen",
    image: "/images/dishes/dish-1.png",
    qty: 1,
    unitPrice: 260000,
    optionSummary: "Tái vừa · Thêm trứng ốp la",
    status: "cooking",
    etaLabel: "Dự kiến lên món: ~12 phút",
  },
];

export const INITIAL_GUEST_SUPPORT_LOGS: GuestSupportLog[] = [
  {
    id: "sup-1",
    type: "call",
    typeLabel: "Gọi nhân viên",
    title: "Xin thêm đá & khăn lạnh",
    time: "18:22",
    statusLabel: "Đã xử lý",
    done: true,
  },
];

export const GUEST_SUPPORT_PRESETS: Record<GuestSupportType, string[]> = {
  call: ["Thêm chén / đũa", "Thêm khăn lạnh", "Thêm đá / nước lọc", "Dọn bàn"],
  rush: [
    "Hối món Bò bít tết",
    "Hối món Khoai tây chiên",
    "Kiểm tra món còn thiếu",
  ],
  cancel: [
    "Đổi sang món khác",
    "Đặt nhầm số lượng",
    "Khách chờ quá lâu",
  ],
};

export const INITIAL_AI_MESSAGES: GuestAiMessage[] = [
  {
    id: "ai-1",
    sender: "ai",
    text: "Chào Minh Anh! Mình có thể gợi ý món theo khẩu vị, ngân sách hoặc kiểm tra tiến độ món của Bàn 08.",
  },
  {
    id: "ai-2",
    sender: "guest",
    text: "Gợi ý 1 món chính ít cay dưới 250k và kiểm tra món đang nấu giúp mình.",
  },
  {
    id: "ai-3",
    sender: "ai",
    text: "Mình gợi ý món chính ít cay phù hợp ngân sách dưới 250.000 đ cho bạn:",
    recommendedDishId: "bo-bit-tet",
    showOrderEta: true,
  },
];
