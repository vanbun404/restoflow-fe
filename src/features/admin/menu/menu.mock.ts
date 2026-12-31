import type { AdminDish } from "./menu.types";

export const ADMIN_MENU_ENDPOINTS = {
  CATEGORIES: "/api/admin/categories",
  DISHES: "/api/admin/menu",
  DISH_DETAIL: "/api/admin/menu/:id",
} as const;

export const ALLERGEN_OPTIONS = [
  "Hải sản",
  "Đậu phộng",
  "Sữa",
  "Gluten",
] as const;

export const INITIAL_MENU_CATEGORIES: string[] = [
  "Món chính",
  "Đồ uống",
  "Món phụ",
];

export const INITIAL_MENU_DISHES: AdminDish[] = [
  {
    id: "1",
    sku: "MC-001",
    name: "Bò bít tết sốt tiêu đen",
    description:
      "Thăn ngoại bò Úc áp chảo, sốt tiêu Phú Quốc & bánh mì bơ tỏi",
    category: "Món chính",
    price: 245000,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCgEhqTarxWFmJVHGP2TyZTdzGsuZaibnliNa7aCY-of6Xd7iJdVzedfsE7zWwxlieDGEgXjm7Lnx2uAYdMze5J8H7RovrOy8ZUpKFhgbcWqH07_3vvxj5nbKWw6So64tzRB1HBIQ_ccCTvwEF5l8M35DVfQaMRkSdAatZl59JqIn5UzHZF0wiL9WEoEI_6FkEGvgc1wqH6yJDEz1u2NmEImHeAkKh8oVZ5NTY0Iw-XIjB60sDmPlQE",
    allergens: ["Sữa", "Gluten"],
    selling: true,
    available: true,
  },
  {
    id: "2",
    sku: "MC-002",
    name: "Lẩu Thái hải sản chua cay",
    description:
      "Tôm sú, mực ống, nghêu, nấm kim châm & bún tươi (phần 2-3 người)",
    category: "Món chính",
    price: 360000,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrB0OhdV5VQ5NKnLGkgVFCwg9uuGD4uwIhMhsLWH-YTAGfjdq5sVzp_Phl-NqX29abj5hzgRCgDQFldi6oGbaFqKJRuJCtXeZ-DriAb5ShVYhSL82V3g5ivHH5d5DURLgbmNZajubhWmbhPP3X6SRPTbbWC9FpiOJ0yefsM2UnTLPQ7K9ymSSg9AspWkBs1Rb97yjgK4gmL01jRKcnQhzyErITQ_lkkNcUU2669gO6BoDpmO3FYW",
    allergens: ["Hải sản"],
    selling: true,
    available: true,
  },
  {
    id: "3",
    sku: "MP-003",
    name: "Gỏi ngó sen tôm thịt",
    description:
      "Ngó sen giòn, tôm luộc, thịt ba chỉ, rau răm & đậu phộng rang",
    category: "Món phụ",
    price: 95000,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBlHx0h8Pc4uhewSaVFdSGi2y67vCz-mf4aZHGAXbxT_4uClGB8SjuPcm5zoLsIcklAuSDB1C3wTvypwplOc6R7x5zOlAjY71vLnqMVyxG6audeS7PdwZFezQAHqJdbixcW5f0q5VE_KNzMrA7cV-LjCYVmPno28UETwiS4-PSAnDW-ydXTfXzVTcZfm_wFF4ALnydSICWJoUHdFvMbMzoQ93MuktorFdWKknpIBKnQgCb5Km_s--oBIYU",
    allergens: ["Hải sản", "Đậu phộng"],
    selling: true,
    available: false,
  },
  {
    id: "4",
    sku: "MP-004",
    name: "Khoai tây chiên bơ tỏi",
    description:
      "Khoai tây cắt sợi chiên giòn xóc bơ tỏi thơm & lá ngò tây",
    category: "Món phụ",
    price: 65000,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBIdmuZvN4QEDPBkTNPgyuQ9RYYaqPFn0vyoax5E6_ApDrN4tZsldEYpyQ4BjHf74RLorJAtfLNXB7L7M14GlrUnZDcIViUG01BIjx6G-BkOV2lwRTn2OpRCCskA4I_0QDTFERyDL2uDBY_D1AoTg0G6Lk3ynzq5QUSHuMMdYqPS9YVP_XzFK4EEWx3TusQ7iV_hzKUC-AuhgOzMF4oZcbfvKN5ylYN8GGDwyqc_H5oABTCXwDMSfpnRjjnSnIjnA",
    allergens: ["Sữa"],
    selling: true,
    available: true,
  },
  {
    id: "5",
    sku: "DU-005",
    name: "Trà đào cam sả",
    description:
      "Trà đen ủ lạnh, đào ngâm giòn, cam vàng & sả tươi thanh mát",
    category: "Đồ uống",
    price: 49000,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCW2CMNjevRZmX7VHj8kiObxrMg7pzUMnm0bJmvJP8rYa7nUC5eiTZK7XLGJTyZ_jhj8J70AI6tW6JFg3Lo3AH_cr-22mqPUHMwSjQwcN4MB3PmWg7rGNzFPK7a1pJqEdy_hjcQt-REvNFkrXK7lsaWSey1Lj__yVooixEkEmFdcLHhzITR6DsE814-u6kOhvhoeje1K66diyZGHBd4XPOWCEkNYV9mZrFAbSAJpBb5rpMouZ1f5Gwxz8Vmp_si",
    allergens: [],
    selling: true,
    available: true,
  },
  {
    id: "6",
    sku: "DU-006",
    name: "Cà phê sữa đá Sài Gòn",
    description: "Cà phê phin rang xay nguyên chất pha sữa đặc có đường",
    category: "Đồ uống",
    price: 39000,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCcgFSHWsOlOglWQqd4lbAeMkdj0g_w9fjTANH2pbIGMeREr4FeZZgmBKqbQ675X9EBbk_apr2u1Hp2Ry1bETw4FrRxMo0FrCmkCrPskkzBJjczFxsC-kC0YXBiHMzcgJYn_GGXxXmGEniR3oML1SFscVpzuLfi8UTPiJv7Y9ITV9oB2pqqLWY6qEsGJ80EgCh5KSYSljjeJ1TCYRfzTXDTAXzfKJ9vU2TjKZORDmRBge5NPx1dK649qUZXYSw",
    allergens: ["Sữa"],
    selling: false,
    available: true,
  },
];
