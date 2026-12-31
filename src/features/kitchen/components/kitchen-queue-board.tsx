"use client";

import { AlertTriangle, CircleCheck } from "lucide-react";
import { KITCHEN_STATION_LABELS } from "../constants/kitchen.constants";
import type { KitchenTicket } from "../types/kitchen.types";
import { formatElapsedTime, getTimerBadgeClass } from "../utils/kitchen.utils";

interface KitchenQueueBoardProps {
  tickets: KitchenTicket[];
  selectedTicketId: string | null;
  onSelectTicket: (ticketId: string) => void;
  onStartTicket: (ticket: KitchenTicket) => void;
  onCompleteTicket: (ticket: KitchenTicket) => void;
}

export function KitchenQueueBoard({
  tickets,
  selectedTicketId,
  onSelectTicket,
  onStartTicket,
  onCompleteTicket,
}: KitchenQueueBoardProps) {
  const newTickets = tickets.filter((t) => t.status === "new");
  const cookingTickets = tickets.filter((t) => t.status === "cooking");
  const doneTickets = tickets.filter((t) => t.status === "done");

  return (
    <div className="overflow-x-auto pb-1">
      <section
        aria-label="Hàng đợi chế biến"
        className="grid grid-cols-3 gap-4 items-start min-w-[820px] lg:min-w-0"
      >
        {/* Cột 1: Đơn mới */}
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-3 flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Đơn mới
              </h2>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-body text-label-sm font-semibold tabular-nums">
              {newTickets.length}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {newTickets.length === 0 ? (
              <p className="py-8 text-center font-body text-body-sm text-light-on-surface-variant">
                Không có đơn mới trong khu vực này.
              </p>
            ) : (
              newTickets.map((ticket) => {
                const isSelected = selectedTicketId === ticket.id;
                return (
                  <article
                    key={ticket.id}
                    onClick={() => onSelectTicket(ticket.id)}
                    className={`cursor-pointer bg-light-surface-container-lowest rounded-lg p-3.5 shadow-sm flex flex-col gap-2.5 transition-colors ${
                      isSelected
                        ? "border-2 border-light-primary"
                        : "border border-light-outline-variant hover:border-light-primary"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-light-primary-container text-light-on-primary-container font-body text-label-md font-semibold tabular-nums">
                          {ticket.tableName}
                        </span>
                        <span className="font-mono text-mono-md text-light-on-surface-variant">
                          {ticket.orderCode}
                        </span>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded font-mono text-mono-md tabular-nums ${getTimerBadgeClass(
                          ticket.elapsedSeconds,
                          ticket.status,
                        )}`}
                      >
                        {formatElapsedTime(ticket.elapsedSeconds)}
                      </span>
                    </div>

                    <div>
                      <p className="font-body text-title-md text-light-on-surface font-semibold">
                        {ticket.dishTitle}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                        Ghi chú: {ticket.note}
                      </p>
                      {ticket.allergy ? (
                        <span
                          className={`inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded font-body text-label-sm font-medium ${
                            ticket.allergySeverity === "warning"
                              ? "bg-warning-container text-on-warning-container"
                              : "bg-danger-container text-on-danger-container"
                          }`}
                        >
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          <span>{ticket.allergy}</span>
                        </span>
                      ) : null}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        {KITCHEN_STATION_LABELS[ticket.station]}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartTicket(ticket);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md font-medium hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        Bắt đầu làm
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>

        {/* Cột 2: Đang chế biến */}
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-3 flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-info" />
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Đang chế biến
              </h2>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-info-container text-on-info-container font-body text-label-sm font-semibold tabular-nums">
              {cookingTickets.length}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {cookingTickets.length === 0 ? (
              <p className="py-8 text-center font-body text-body-sm text-light-on-surface-variant">
                Chưa có món nào đang chế biến.
              </p>
            ) : (
              cookingTickets.map((ticket) => {
                const isSelected = selectedTicketId === ticket.id;
                return (
                  <article
                    key={ticket.id}
                    onClick={() => onSelectTicket(ticket.id)}
                    className={`cursor-pointer bg-light-surface-container-lowest rounded-lg p-3.5 shadow-sm flex flex-col gap-2.5 transition-colors ${
                      isSelected
                        ? "border-2 border-light-primary"
                        : "border border-light-outline-variant hover:border-light-primary"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-light-primary-container text-light-on-primary-container font-body text-label-md font-semibold tabular-nums">
                          {ticket.tableName}
                        </span>
                        <span className="font-mono text-mono-md text-light-on-surface-variant">
                          {ticket.orderCode}
                        </span>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded font-mono text-mono-md tabular-nums ${getTimerBadgeClass(
                          ticket.elapsedSeconds,
                          ticket.status,
                        )}`}
                      >
                        {formatElapsedTime(ticket.elapsedSeconds)}
                      </span>
                    </div>

                    <div>
                      <p className="font-body text-title-md text-light-on-surface font-semibold">
                        {ticket.dishTitle}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                        Ghi chú: {ticket.note}
                      </p>
                      {ticket.allergy ? (
                        <span
                          className={`inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded font-body text-label-sm font-medium ${
                            ticket.allergySeverity === "warning"
                              ? "bg-warning-container text-on-warning-container"
                              : "bg-danger-container text-on-danger-container"
                          }`}
                        >
                          {ticket.allergySeverity === "danger" ? (
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          ) : null}
                          <span>{ticket.allergy}</span>
                        </span>
                      ) : null}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        {KITCHEN_STATION_LABELS[ticket.station]}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onCompleteTicket(ticket);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-success-container text-on-success-container font-body text-label-md font-medium hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        Hoàn thành
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>

        {/* Cột 3: Hoàn thành (Chờ phục vụ nhận) */}
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-3 flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-light-primary" />
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Hoàn thành
              </h2>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-body text-label-sm font-semibold tabular-nums">
              {doneTickets.length}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {doneTickets.length === 0 ? (
              <p className="py-8 text-center font-body text-body-sm text-light-on-surface-variant">
                Chưa có món nào chờ phục vụ nhận.
              </p>
            ) : (
              doneTickets.map((ticket) => {
                const isSelected = selectedTicketId === ticket.id;
                return (
                  <article
                    key={ticket.id}
                    onClick={() => onSelectTicket(ticket.id)}
                    className={`cursor-pointer bg-light-surface-container-lowest rounded-lg p-3.5 shadow-sm flex flex-col gap-2 transition-colors ${
                      isSelected
                        ? "border-2 border-light-primary"
                        : "border border-light-outline-variant hover:border-light-primary"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-success-container text-on-success-container font-body text-label-md font-semibold tabular-nums">
                          {ticket.tableName}
                        </span>
                        <span className="font-mono text-mono-md text-light-on-surface-variant">
                          {ticket.orderCode}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-success-container text-on-success-container font-body text-label-sm">
                        <CircleCheck className="w-3.5 h-3.5 shrink-0" />
                        Chờ PV nhận
                      </span>
                    </div>
                    <p className="font-body text-title-md text-light-on-surface font-medium">
                      {ticket.dishTitle}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {KITCHEN_STATION_LABELS[ticket.station]} ·{" "}
                      {ticket.completedSummary ?? "Vừa hoàn thành"}
                    </p>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
