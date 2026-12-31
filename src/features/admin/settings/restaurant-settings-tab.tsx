"use client";

import { QrCode, Store } from "lucide-react";
import type { RestaurantSettingsState } from "./settings.types";

interface RestaurantSettingsTabProps {
  settings: RestaurantSettingsState;
  onUpdate: <K extends keyof RestaurantSettingsState>(
    key: K,
    value: RestaurantSettingsState[K],
  ) => void;
}

export function RestaurantSettingsTab({
  settings,
  onUpdate,
}: RestaurantSettingsTabProps) {
  return (
    <section
      aria-label="Cấu hình thông tin và vận hành"
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
    >
      {/* Card 1: Restaurant Info */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-3 pb-3 border-b border-light-outline-variant">
          <span className="w-9 h-9 rounded-lg bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
            <Store className="w-5 h-5" />
          </span>
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Thông tin nhà hàng
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Hiển thị trên hóa đơn thanh toán và trang QR gọi món
            </p>
          </div>
        </div>

        <div>
          <label
            htmlFor="cfg-name"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Tên thương hiệu / Chi nhánh
          </label>
          <input
            id="cfg-name"
            type="text"
            value={settings.brandName}
            onChange={(e) => onUpdate("brandName", e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>

        <div>
          <label
            htmlFor="cfg-address"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Địa chỉ chi nhánh
          </label>
          <input
            id="cfg-address"
            type="text"
            value={settings.address}
            onChange={(e) => onUpdate("address", e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="cfg-phone"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Hotline đặt bàn
            </label>
            <input
              id="cfg-phone"
              type="tel"
              value={settings.phone}
              onChange={(e) => onUpdate("phone", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
          <div>
            <label
              htmlFor="cfg-hours"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Giờ phục vụ
            </label>
            <input
              id="cfg-hours"
              type="text"
              value={settings.openHours}
              onChange={(e) => onUpdate("openHours", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </div>
      </div>

      {/* Card 2: Payment, Tax & Automation */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-3 pb-3 border-b border-light-outline-variant">
          <span className="w-9 h-9 rounded-lg bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" />
          </span>
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Thanh toán, Thuế &amp; Tự động hóa
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Cấu hình thuế VAT, VietQR và quy tắc trừ kho tự động
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="cfg-vat"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Thuế suất VAT (%)
            </label>
            <select
              id="cfg-vat"
              value={settings.vatRate}
              onChange={(e) => onUpdate("vatRate", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              <option value="8">8% (Áp dụng hiện tại)</option>
              <option value="10">10%</option>
              <option value="0">0% (Không tính VAT)</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="cfg-service-fee"
              className="block font-body text-label-md text-light-on-surface mb-1"
            >
              Phí phục vụ (%)
            </label>
            <select
              id="cfg-service-fee"
              value={settings.serviceFeeRate}
              onChange={(e) => onUpdate("serviceFeeRate", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              <option value="0">0% (Miễn phí)</option>
              <option value="5">5%</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="cfg-bank"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Tài khoản VietQR nhận thanh toán
          </label>
          <input
            id="cfg-bank"
            type="text"
            value={settings.bankAccount}
            onChange={(e) => onUpdate("bankAccount", e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>

        <div className="flex flex-col gap-3 pt-2 border-t border-light-outline-variant">
          <label className="flex items-center justify-between gap-4 cursor-pointer select-none">
            <span className="font-body text-body-md text-light-on-surface">
              Tự động in phiếu bếp khi khách đặt qua mã QR
            </span>
            <input
              type="checkbox"
              checked={settings.autoPrintKitchen}
              onChange={(e) => onUpdate("autoPrintKitchen", e.target.checked)}
              className="w-4 h-4 rounded accent-light-primary"
            />
          </label>
          <label className="flex items-center justify-between gap-4 cursor-pointer select-none">
            <span className="font-body text-body-md text-light-on-surface">
              Tự động trừ kho theo công thức khi bếp xác nhận
            </span>
            <input
              type="checkbox"
              checked={settings.autoDeductInventory}
              onChange={(e) =>
                onUpdate("autoDeductInventory", e.target.checked)
              }
              className="w-4 h-4 rounded accent-light-primary"
            />
          </label>
        </div>
      </div>
    </section>
  );
}
