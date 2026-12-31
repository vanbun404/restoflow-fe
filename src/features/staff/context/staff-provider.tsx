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
  INITIAL_READY_DISHES,
  INITIAL_STAFF_TABLES,
  INITIAL_SUPPORT_REQUESTS,
} from "../constants/staff.constants";
import type {
  StaffMenuDish,
  StaffReadyDish,
  StaffSupportRequest,
  StaffTable,
} from "../types/staff.types";

interface StaffContextValue {
  tables: StaffTable[];
  readyDishes: StaffReadyDish[];
  requests: StaffSupportRequest[];
  pendingRequestCount: number;
  markReadyDishDelivered: (readyId: string) => void;
  markTableItemDelivered: (tableId: string, itemId: string) => void;
  remindKitchen: (tableName: string, dishName: string) => void;
  requestTableCheckout: (tableId: string) => void;
  advanceSupportRequest: (
    reqId: string,
    nextState: "progress" | "done",
  ) => void;
  submitAssistedOrder: (
    tableId: string,
    selectedItems: { dish: StaffMenuDish; qty: number }[],
    note: string,
  ) => void;
  showToast: (message: string) => void;
}

const StaffContext = createContext<StaffContextValue | null>(null);

function getNowHHMM(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

export function StaffProvider({ children }: { children: ReactNode }) {
  const [tables, setTables] = useState<StaffTable[]>(INITIAL_STAFF_TABLES);
  const [readyDishes, setReadyDishes] =
    useState<StaffReadyDish[]>(INITIAL_READY_DISHES);
  const [requests, setRequests] = useState<StaffSupportRequest[]>(
    INITIAL_SUPPORT_REQUESTS,
  );
  const { toast, showToast } = useToast(2400);

  const markReadyDishDelivered = useCallback(
    (readyId: string) => {
      const target = readyDishes.find((r) => r.id === readyId);
      if (!target) return;

      setReadyDishes((prev) => prev.filter((r) => r.id !== readyId));

      const servedTime = getNowHHMM();
      setTables((prev) =>
        prev.map((table) => {
          if (table.id !== target.tableId) return table;
          return {
            ...table,
            items: table.items.map((item) =>
              item.status === "ready" &&
              target.dishTitle.toLowerCase().includes(item.name.toLowerCase())
                ? {
                    ...item,
                    status: "served",
                    subtitle: `Đã lên bàn lúc ${servedTime}`,
                  }
                : item,
            ),
          };
        }),
      );

      showToast(`Đã xác nhận giao ${target.dishTitle} cho ${target.tableName}`);
    },
    [readyDishes, showToast],
  );

  const markTableItemDelivered = useCallback(
    (tableId: string, itemId: string) => {
      const servedTime = getNowHHMM();
      let matchedName = "";

      setTables((prev) =>
        prev.map((table) => {
          if (table.id !== tableId) return table;
          return {
            ...table,
            items: table.items.map((item) => {
              if (item.id !== itemId) return item;
              matchedName = item.name;
              return {
                ...item,
                status: "served",
                subtitle: `Đã lên bàn lúc ${servedTime}`,
              };
            }),
          };
        }),
      );

      if (matchedName) {
        setReadyDishes((prev) =>
          prev.filter(
            (r) =>
              !(
                r.tableId === tableId &&
                r.dishTitle.toLowerCase().includes(matchedName.toLowerCase())
              ),
          ),
        );
      }

      showToast("Đã xác nhận giao món lên bàn");
    },
    [showToast],
  );

  const remindKitchen = useCallback(
    (tableName: string, dishName: string) => {
      showToast(`Đã gửi nhắc bếp ưu tiên "${dishName}" (${tableName})`);
    },
    [showToast],
  );

  const requestTableCheckout = useCallback(
    (tableId: string) => {
      setTables((prev) =>
        prev.map((t) =>
          t.id === tableId
            ? { ...t, status: "checkout", badgeLabel: "Chờ TT" }
            : t,
        ),
      );
      showToast("Đã gửi yêu cầu thanh toán tới quầy Thu ngân");
    },
    [showToast],
  );

  const advanceSupportRequest = useCallback(
    (reqId: string, nextState: "progress" | "done") => {
      const target = requests.find((r) => r.id === reqId);
      setRequests((prev) =>
        prev.map((r) => {
          if (r.id !== reqId) return r;
          return {
            ...r,
            state: nextState,
            badgeLabel: nextState === "progress" ? "Đang xử lý" : "Đã xong",
          };
        }),
      );

      if (target && nextState === "done") {
        setTables((prev) =>
          prev.map((t) =>
            t.id === target.tableId && t.status === "alert"
              ? { ...t, status: "occupied", badgeLabel: "Có khách" }
              : t,
          ),
        );
      }

      showToast(
        nextState === "progress"
          ? "Đã tiếp nhận yêu cầu hỗ trợ"
          : "Đã đánh dấu hoàn tất yêu cầu",
      );
    },
    [requests, showToast],
  );

  const submitAssistedOrder = useCallback(
    (
      tableId: string,
      selectedItems: { dish: StaffMenuDish; qty: number }[],
      note: string,
    ) => {
      if (selectedItems.length === 0) return;
      const addedTotal = selectedItems.reduce(
        (sum, entry) => sum + entry.dish.price * entry.qty,
        0,
      );
      const nowTime = getNowHHMM();

      setTables((prev) =>
        prev.map((table) => {
          if (table.id !== tableId) return table;
          const isOpening = table.status === "empty";
          const newOrderItems = selectedItems.map(({ dish, qty }, idx) => ({
            id: `ord-${Date.now()}-${idx}`,
            name: dish.name,
            qty,
            unitPrice: dish.price,
            subtitle: note.trim()
              ? `${note.trim()} · Đang chế biến`
              : "Vừa gửi bếp · Đang chế biến",
            status: "preparing" as const,
          }));

          return {
            ...table,
            status: isOpening ? "occupied" : table.status,
            badgeLabel: isOpening ? "Có khách" : table.badgeLabel,
            guestCount: isOpening ? Math.min(2, table.seats) : table.guestCount,
            openedAt: table.openedAt ?? nowTime,
            sessionCode:
              table.sessionCode ?? `#RF-${Math.floor(1050 + Math.random() * 40)}`,
            totalAmount: table.totalAmount + addedTotal,
            orderRoundLabel: `Lượt mới · ${nowTime}`,
            items: [...newOrderItems, ...table.items],
          };
        }),
      );

      const totalCount = selectedItems.reduce((sum, x) => sum + x.qty, 0);
      showToast(`Đã gửi ${totalCount} món xuống bếp & cập nhật chi tiết bàn`);
    },
    [showToast],
  );

  const pendingRequestCount = useMemo(
    () => requests.filter((r) => r.state === "pending").length,
    [requests],
  );

  const value = useMemo<StaffContextValue>(
    () => ({
      tables,
      readyDishes,
      requests,
      pendingRequestCount,
      markReadyDishDelivered,
      markTableItemDelivered,
      remindKitchen,
      requestTableCheckout,
      advanceSupportRequest,
      submitAssistedOrder,
      showToast,
    }),
    [
      tables,
      readyDishes,
      requests,
      pendingRequestCount,
      markReadyDishDelivered,
      markTableItemDelivered,
      remindKitchen,
      requestTableCheckout,
      advanceSupportRequest,
      submitAssistedOrder,
      showToast,
    ],
  );

  return (
    <StaffContext.Provider value={value}>
      {children}
      <ToastBanner message={toast} />
    </StaffContext.Provider>
  );
}

export function useStaff(): StaffContextValue {
  const ctx = useContext(StaffContext);
  if (!ctx) {
    throw new Error("useStaff phải được sử dụng bên trong StaffProvider.");
  }
  return ctx;
}
