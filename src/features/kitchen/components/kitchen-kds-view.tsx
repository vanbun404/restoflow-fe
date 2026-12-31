"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ToastBanner } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/features/auth";
import { useToast } from "@/hooks/use-toast";
import {
  INITIAL_CANCEL_REQUESTS,
  INITIAL_KITCHEN_HISTORY,
  INITIAL_KITCHEN_TICKETS,
  INITIAL_SHORTAGE_OPTIONS,
} from "../constants/kitchen.constants";
import type {
  KitchenCancelRequest,
  KitchenHistoryRecord,
  KitchenMainTab,
  KitchenStationFilter,
  KitchenTicket,
} from "../types/kitchen.types";
import { formatNowHHMM } from "../utils/kitchen.utils";
import { AllergyConfirmModal } from "./allergy-confirm-modal";
import { KitchenHeader } from "./kitchen-header";
import { KitchenHistoryTable } from "./kitchen-history-table";
import { KitchenQueueBoard } from "./kitchen-queue-board";
import { KitchenSidebar } from "./kitchen-sidebar";

export function KitchenKdsView() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { toast, showToast } = useToast(2400);

  const [tickets, setTickets] = useState<KitchenTicket[]>(
    INITIAL_KITCHEN_TICKETS,
  );
  const [history, setHistory] = useState<KitchenHistoryRecord[]>(
    INITIAL_KITCHEN_HISTORY,
  );
  const [cancelRequests, setCancelRequests] = useState<KitchenCancelRequest[]>(
    INITIAL_CANCEL_REQUESTS,
  );
  const [stationFilter, setStationFilter] =
    useState<KitchenStationFilter>("all");
  const [mainTab, setMainTab] = useState<KitchenMainTab>("queue");
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(
    INITIAL_KITCHEN_TICKETS[0]?.id ?? null,
  );
  const [pendingAllergyTicket, setPendingAllergyTicket] =
    useState<KitchenTicket | null>(null);
  const [selectedShortage, setSelectedShortage] = useState<string>(
    INITIAL_SHORTAGE_OPTIONS[0]?.label ?? "",
  );

  // Đếm tăng thời gian chờ mỗi giây cho các món ở cột Đơn mới & Đang chế biến
  useEffect(() => {
    const timer = window.setInterval(() => {
      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.status === "done"
            ? ticket
            : { ...ticket, elapsedSeconds: ticket.elapsedSeconds + 1 },
        ),
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const visibleTickets = useMemo(() => {
    if (stationFilter === "all") return tickets;
    return tickets.filter((t) => t.station === stationFilter);
  }, [tickets, stationFilter]);

  const visibleHistory = useMemo(() => {
    if (stationFilter === "all") return history;
    return history.filter((item) => item.station === stationFilter);
  }, [history, stationFilter]);

  const selectedTicket = useMemo(() => {
    return (
      tickets.find((t) => t.id === selectedTicketId) ??
      visibleTickets[0] ??
      null
    );
  }, [tickets, selectedTicketId, visibleTickets]);

  function moveTicketToCooking(ticket: KitchenTicket, acknowledged = false) {
    setTickets((prev) => {
      const target = prev.find((t) => t.id === ticket.id);
      if (!target) return prev;
      const updated: KitchenTicket = {
        ...target,
        status: "cooking",
        allergyAcknowledged: acknowledged || target.allergyAcknowledged,
      };
      return [updated, ...prev.filter((t) => t.id !== ticket.id)];
    });
    setSelectedTicketId(ticket.id);
    showToast(
      acknowledged
        ? `Đã xác nhận dị ứng — bắt đầu làm ${ticket.dishTitle}`
        : `Đã chuyển ${ticket.orderCode} sang Đang chế biến`,
    );
  }

  function handleStartTicket(ticket: KitchenTicket) {
    if (ticket.allergy && !ticket.allergyAcknowledged) {
      setPendingAllergyTicket(ticket);
      return;
    }
    moveTicketToCooking(ticket, false);
  }

  function handleConfirmAllergy(ticket: KitchenTicket) {
    setPendingAllergyTicket(null);
    moveTicketToCooking(ticket, true);
  }

  function handleCompleteTicket(ticket: KitchenTicket) {
    const prepMinutes = Math.max(1, Math.round(ticket.elapsedSeconds / 60));
    const completedAt = formatNowHHMM();

    setTickets((prev) => {
      const target = prev.find((t) => t.id === ticket.id);
      if (!target) return prev;
      const updated: KitchenTicket = {
        ...target,
        status: "done",
        completedSummary: `Xong lúc ${completedAt} (${prepMinutes}p)`,
      };
      return [updated, ...prev.filter((t) => t.id !== ticket.id)];
    });

    setHistory((prev) => [
      {
        id: `H-${Date.now()}`,
        orderCode: ticket.orderCode,
        tableName: ticket.tableName,
        dishTitle: ticket.dishTitle,
        station: ticket.station,
        prepMinutes,
        completedAt,
        statusLabel: "Chờ PV nhận",
      },
      ...prev,
    ]);

    showToast("Đã hoàn thành món — thông báo tới Phục vụ");
  }

  function handleResolveCancel(id: string, action: "approved" | "rejected") {
    setCancelRequests((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, resolution: action } : item,
      ),
    );
    showToast(
      action === "approved" ? "Đã duyệt hủy món" : "Đã từ chối yêu cầu hủy",
    );
  }

  function handleReportShortage() {
    if (!selectedShortage) return;
    showToast(`Đã báo thiếu "${selectedShortage}" tới Quản lý & Phục vụ`);
  }

  async function handleLogout() {
    await logout();
    router.push(ROUTES.AUTH.LOGIN);
  }

  const chefDisplay = user?.displayName
    ? `Nhân sự bếp: ${user.displayName}`
    : "Bếp trưởng: Hoàng Nam";

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <KitchenHeader
        chefName={chefDisplay}
        stationFilter={stationFilter}
        onChangeStation={setStationFilter}
        mainTab={mainTab}
        onChangeMainTab={setMainTab}
        onLogout={handleLogout}
      />

      <main className="flex-1 p-4 sm:p-6 grid grid-cols-1 xl:grid-cols-12 gap-5 items-start max-w-[1600px] w-full mx-auto">
        <div className="xl:col-span-9 flex flex-col gap-4 min-w-0">
          {mainTab === "queue" ? (
            <KitchenQueueBoard
              tickets={visibleTickets}
              selectedTicketId={selectedTicket?.id ?? null}
              onSelectTicket={setSelectedTicketId}
              onStartTicket={handleStartTicket}
              onCompleteTicket={handleCompleteTicket}
            />
          ) : (
            <KitchenHistoryTable records={visibleHistory} />
          )}
        </div>

        <div className="xl:col-span-3">
          <KitchenSidebar
            selectedTicket={selectedTicket}
            cancelRequests={cancelRequests}
            onResolveCancel={handleResolveCancel}
            shortageOptions={INITIAL_SHORTAGE_OPTIONS}
            selectedShortage={selectedShortage}
            onChangeShortage={setSelectedShortage}
            onReportShortage={handleReportShortage}
          />
        </div>
      </main>

      <AllergyConfirmModal
        ticket={pendingAllergyTicket}
        onClose={() => setPendingAllergyTicket(null)}
        onConfirm={handleConfirmAllergy}
      />

      <ToastBanner message={toast} />
    </div>
  );
}
