"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ToastBanner } from "@/components/ui";
import { useToast } from "@/hooks/use-toast";
import {
  GUEST_DISHES,
  INITIAL_AI_MESSAGES,
  INITIAL_GUEST_CART,
  INITIAL_GUEST_ORDERS,
  INITIAL_GUEST_SUPPORT_LOGS,
} from "../constants/guest.constants";
import type {
  GuestAiMessage,
  GuestCartItem,
  GuestDish,
  GuestOrderItem,
  GuestPaymentMethod,
  GuestSupportLog,
  GuestSupportType,
} from "../types/guest.types";

interface GuestContextValue {
  guestName: string;
  setGuestName: (name: string) => void;
  cart: GuestCartItem[];
  cartNote: string;
  setCartNote: (note: string) => void;
  orders: GuestOrderItem[];
  supportLogs: GuestSupportLog[];
  aiMessages: GuestAiMessage[];
  paymentMethod: GuestPaymentMethod;
  setPaymentMethod: (method: GuestPaymentMethod) => void;
  cartCount: number;
  cartSubtotal: number;
  cartVat: number;
  cartTotal: number;
  orderSubtotal: number;
  orderVat: number;
  orderTotal: number;
  cookingOrderCount: number;
  addQuickDish: (dish: GuestDish) => void;
  addConfiguredDish: (
    dish: GuestDish,
    qty: number,
    unitPrice: number,
    optionSummary: string,
  ) => void;
  updateCartQty: (cartItemId: string, delta: number) => void;
  removeCartItem: (cartItemId: string) => void;
  submitCartToKitchen: () => void;
  sendSupportRequest: (type: GuestSupportType, message: string) => void;
  sendAiPrompt: (prompt: string) => void;
  showToast: (message: string) => void;
}

const GuestContext = createContext<GuestContextValue | null>(null);

function getNowHHMM(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

export function GuestProvider({ children }: { children: ReactNode }) {
  const [guestName, setGuestName] = useState("Minh Anh");
  const [cart, setCart] = useState<GuestCartItem[]>(INITIAL_GUEST_CART);
  const [cartNote, setCartNote] = useState("Mang đồ uống ra trước giúp mình nhé");
  const [orders, setOrders] = useState<GuestOrderItem[]>(INITIAL_GUEST_ORDERS);
  const [supportLogs, setSupportLogs] = useState<GuestSupportLog[]>(
    INITIAL_GUEST_SUPPORT_LOGS,
  );
  const [aiMessages, setAiMessages] =
    useState<GuestAiMessage[]>(INITIAL_AI_MESSAGES);
  const [paymentMethod, setPaymentMethod] =
    useState<GuestPaymentMethod>("vietqr");
  const { toast, showToast } = useToast(2400);

  const addQuickDish = useCallback(
    (dish: GuestDish) => {
      setCart((prev) => {
        const existing = prev.find((c) => c.dishId === dish.id);
        if (existing) {
          return prev.map((c) =>
            c.id === existing.id ? { ...c, qty: c.qty + 1 } : c,
          );
        }
        return [
          ...prev,
          {
            id: `c-${Date.now()}`,
            dishId: dish.id,
            name: dish.name,
            image: dish.image,
            unitPrice: dish.price,
            qty: 1,
            optionSummary: `Tiêu chuẩn · ${guestName || "Khách"}`,
            addedBy: guestName || "Khách",
          },
        ];
      });
      showToast(`Đã thêm "${dish.name}" vào giỏ hàng`);
    },
    [guestName, showToast],
  );

  const addConfiguredDish = useCallback(
    (
      dish: GuestDish,
      qty: number,
      unitPrice: number,
      optionSummary: string,
    ) => {
      setCart((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          dishId: dish.id,
          name: dish.name,
          image: dish.image,
          unitPrice,
          qty,
          optionSummary: optionSummary || guestName || "Khách",
          addedBy: guestName || "Khách",
        },
      ]);
      showToast(`Đã thêm ${qty}x ${dish.name} vào giỏ hàng`);
    },
    [guestName, showToast],
  );

  const updateCartQty = useCallback((cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === cartItemId ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0),
    );
  }, []);

  const removeCartItem = useCallback(
    (cartItemId: string) => {
      setCart((prev) => prev.filter((c) => c.id !== cartItemId));
      showToast("Đã xóa món khỏi giỏ hàng");
    },
    [showToast],
  );

  const submitCartToKitchen = useCallback(() => {
    if (cart.length === 0) return;
    const newOrders: GuestOrderItem[] = cart.map((item, idx) => ({
      id: `ord-${Date.now()}-${idx}`,
      dishId: item.dishId,
      name: item.name,
      image: item.image,
      qty: item.qty,
      unitPrice: item.unitPrice,
      optionSummary: item.optionSummary,
      status: "cooking",
      etaLabel: "Dự kiến lên món: ~12 phút",
    }));
    setOrders((prev) => [...newOrders, ...prev]);
    setCart([]);
    showToast("Đã gửi đơn xuống bếp thành công!");
  }, [cart, showToast]);

  const sendSupportRequest = useCallback(
    (type: GuestSupportType, message: string) => {
      const labelMap: Record<GuestSupportType, string> = {
        call: "Gọi nhân viên",
        rush: "Hối món",
        cancel: "Hủy món",
      };
      const entry: GuestSupportLog = {
        id: `sup-${Date.now()}`,
        type,
        typeLabel: labelMap[type],
        title: message.trim() || labelMap[type],
        time: getNowHHMM(),
        statusLabel: "Đang chuyển phục vụ",
        done: false,
      };
      setSupportLogs((prev) => [entry, ...prev]);
      showToast(`Đã gửi yêu cầu "${labelMap[type]}" tới nhân viên!`);
    },
    [showToast],
  );

  const sendAiPrompt = useCallback((prompt: string) => {
    const text = prompt.trim();
    if (!text) return;

    const lower = text.toLowerCase();
    const guestMsg: GuestAiMessage = {
      id: `u-${Date.now()}`,
      sender: "guest",
      text,
    };

    let replyText =
      "Mình gợi ý món bán chạy đang còn sẵn tại bếp của Bàn 08 cho bạn:";
    let recommendedDishId: string | undefined = "bo-bit-tet";
    let showOrderEta = false;

    if (lower.includes("eta") || lower.includes("tiến độ") || lower.includes("nấu")) {
      replyText = "Mình vừa kiểm tra tiến độ đơn hiện tại của Bàn 08:";
      recommendedDishId = undefined;
      showOrderEta = true;
    } else if (lower.includes("combo") || lower.includes("400k")) {
      replyText =
        "Với ngân sách dưới 400.000 đ, bạn có thể chọn Bò bít tết sốt tiêu đen (245k) + Khoai tây chiên bơ tỏi (65k) + Trà đào cam sả (49k) = 359.000 đ:";
      recommendedDishId = "bo-bit-tet";
    } else if (lower.includes("uống") || lower.includes("nước") || lower.includes("trà")) {
      replyText =
        "Đồ uống mát lạnh được yêu thích nhất hôm nay là Trà đào cam sả (49.000 đ):";
      recommendedDishId = "tra-dao-cam-sa";
    } else if (lower.includes("không cay") || lower.includes("trẻ em")) {
      replyText =
        "Món không cay, dễ ăn và lên món nhanh (6–8 phút) cho bạn tham khảo:";
      recommendedDishId = "khoai-tay-bo-toi";
    } else if (lower.includes("lẩu") || lower.includes("cay")) {
      replyText =
        "Nếu nhóm bạn thích vị chua cay đậm đà, Lẩu Thái Tomyum hải sản (389.000 đ) đang sẵn sàng:";
      recommendedDishId = "lau-thai-tomyum";
    } else {
      const matched = GUEST_DISHES.find(
        (d) => d.available && d.name.toLowerCase().includes(lower),
      );
      if (matched) {
        replyText = `Món "${matched.name}" hiện đang còn món (${matched.prepTimeLabel}):`;
        recommendedDishId = matched.id;
      }
    }

    const aiReply: GuestAiMessage = {
      id: `a-${Date.now() + 1}`,
      sender: "ai",
      text: replyText,
      recommendedDishId,
      showOrderEta,
    };

    setAiMessages((prev) => [...prev, guestMsg, aiReply]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  );
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0),
    [cart],
  );
  const cartVat = Math.round(cartSubtotal * 0.08);
  const cartTotal = cartSubtotal + cartVat;

  const orderSubtotal = useMemo(
    () => orders.reduce((sum, item) => sum + item.unitPrice * item.qty, 0),
    [orders],
  );
  const orderVat = Math.round(orderSubtotal * 0.08);
  const orderTotal = orderSubtotal + orderVat;

  const cookingOrderCount = useMemo(
    () => orders.filter((item) => item.status !== "served").length,
    [orders],
  );

  const value = useMemo<GuestContextValue>(
    () => ({
      guestName,
      setGuestName,
      cart,
      cartNote,
      setCartNote,
      orders,
      supportLogs,
      aiMessages,
      paymentMethod,
      setPaymentMethod,
      cartCount,
      cartSubtotal,
      cartVat,
      cartTotal,
      orderSubtotal,
      orderVat,
      orderTotal,
      cookingOrderCount,
      addQuickDish,
      addConfiguredDish,
      updateCartQty,
      removeCartItem,
      submitCartToKitchen,
      sendSupportRequest,
      sendAiPrompt,
      showToast,
    }),
    [
      guestName,
      cart,
      cartNote,
      orders,
      supportLogs,
      aiMessages,
      paymentMethod,
      cartCount,
      cartSubtotal,
      cartVat,
      cartTotal,
      orderSubtotal,
      orderVat,
      orderTotal,
      cookingOrderCount,
      addQuickDish,
      addConfiguredDish,
      updateCartQty,
      removeCartItem,
      submitCartToKitchen,
      sendSupportRequest,
      sendAiPrompt,
      showToast,
    ],
  );

  return (
    <GuestContext.Provider value={value}>
      {children}
      <ToastBanner message={toast} />
    </GuestContext.Provider>
  );
}

export function useGuest(): GuestContextValue {
  const ctx = useContext(GuestContext);
  if (!ctx) {
    throw new Error("useGuest phải được sử dụng bên trong GuestProvider.");
  }
  return ctx;
}
