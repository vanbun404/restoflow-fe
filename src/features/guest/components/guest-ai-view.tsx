"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Bot, Headphones, Send } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { formatVnd } from "@/utils/format";
import { GUEST_DISHES, GUEST_TABLE_INFO } from "../constants/guest.constants";
import { useGuest } from "../context/guest-provider";
import { GuestBottomNav } from "./guest-app-shell";

const QUICK_PROMPTS = [
  "Món không cay",
  "Combo dưới 400k",
  "Kiểm tra ETA đơn",
  "Đồ uống mát lạnh",
];

export function GuestAiView() {
  const { aiMessages, orders, sendAiPrompt } = useGuest();
  const [input, setInput] = useState("");

  const cookingOrders = orders.filter((o) => o.status !== "served");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!input.trim()) return;
    sendAiPrompt(input);
    setInput("");
  }

  return (
    <>
      {/* AI Header */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-2 sm:rounded-t-2xl">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-headline text-title-lg text-light-on-surface">
                Trợ lý AI
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-body text-[11px] font-medium">
                ● Sẵn sàng
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">
              {GUEST_TABLE_INFO.tableName} · Tư vấn món &amp; kiểm tra ETA
            </p>
          </div>
        </div>

        <Link
          href={ROUTES.GUEST.SUPPORT}
          aria-label="Gọi nhân viên hỗ trợ"
          className="w-9 h-9 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant flex items-center justify-center hover:bg-light-surface-container-low shrink-0"
        >
          <Headphones className="w-[19px] h-[19px]" />
        </Link>
      </header>

      {/* Chat Messages */}
      <main className="flex-1 px-4 pt-4 pb-4 flex flex-col gap-3.5 overflow-y-auto">
        {aiMessages.map((msg) => {
          const recDish = msg.recommendedDishId
            ? GUEST_DISHES.find((d) => d.id === msg.recommendedDishId)
            : null;

          if (msg.sender === "guest") {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[82%] px-3.5 py-2.5 rounded-2xl rounded-tr-sm bg-light-primary text-light-on-primary font-body text-body-md leading-relaxed">
                  {msg.text}
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex items-start gap-2">
              <div className="w-7 h-7 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-4 h-4" />
              </div>

              <div className="flex-1 min-w-0 flex flex-col gap-2">
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl rounded-tl-sm px-3.5 py-2.5 font-body text-body-md text-light-on-surface leading-relaxed shadow-sm">
                  {msg.text}
                </div>

                {recDish ? (
                  <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-2.5 shadow-sm flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={recDish.image}
                      alt={recDish.name}
                      className="w-14 h-14 rounded-lg object-cover shrink-0 bg-light-surface-container"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-body text-title-md text-light-on-surface font-semibold truncate">
                        {recDish.name}
                      </p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="font-headline text-title-md text-light-primary font-semibold tabular-nums">
                          {formatVnd(recDish.price)}
                        </span>
                        <Link
                          href={ROUTES.GUEST.DISH_DETAIL(recDish.id)}
                          className="px-2.5 py-1 rounded-lg bg-light-primary-container text-light-on-primary-container font-body text-label-sm font-medium hover:opacity-90"
                        >
                          Xem món
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : null}

                {msg.showOrderEta ? (
                  <div className="rounded-xl bg-info-container text-on-info-container p-3 flex flex-col gap-1">
                    <div className="flex items-center justify-between font-body text-label-md font-semibold">
                      <span>Tiến độ đơn {GUEST_TABLE_INFO.orderCode}</span>
                      <span className="font-mono text-mono-md">
                        {GUEST_TABLE_INFO.tableName}
                      </span>
                    </div>
                    {cookingOrders.length === 0 ? (
                      <p className="font-body text-body-sm">
                        Tất cả món của bàn bạn đã được phục vụ xong!
                      </p>
                    ) : (
                      cookingOrders.map((o) => (
                        <p key={o.id} className="font-body text-body-sm">
                          • {o.name}: {o.etaLabel.replace("Dự kiến lên món: ", "")}
                        </p>
                      ))
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </main>

      {/* Quick Prompts & Input Bar */}
      <div className="bg-light-surface-container-lowest border-t border-light-outline-variant px-4 pt-2.5 pb-3 flex flex-col gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendAiPrompt(prompt)}
              className="shrink-0 px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-label-sm text-light-on-surface hover:border-light-primary cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Hỏi trợ lý AI về món ăn, ngân sách, ETA..."
            className="flex-1 px-3.5 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
          <button
            type="submit"
            aria-label="Gửi tin nhắn"
            className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 hover:opacity-90 cursor-pointer"
          >
            <Send className="w-[18px] h-[18px]" />
          </button>
        </form>
      </div>

      <GuestBottomNav />
    </>
  );
}
