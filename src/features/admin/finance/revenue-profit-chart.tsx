"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatMillionVnd } from "@/utils/format";
import type { FinanceChartPoint } from "./finance.types";

interface RevenueProfitChartProps {
  data: FinanceChartPoint[];
}

export function RevenueProfitChart({ data }: RevenueProfitChartProps) {
  return (
    <div className="w-full h-[250px] pt-2">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
          barGap={6}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#E2E8F0"
          />
          <XAxis
            dataKey="label"
            axisLine={{ stroke: "#CBD5E1" }}
            tickLine={false}
            tick={{ fill: "#475569", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748B", fontSize: 11 }}
            tickFormatter={(val: number) => `${val}tr`}
          />
          <Tooltip
            cursor={{ fill: "#F1F5F9" }}
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "8px",
              fontSize: "12px",
              color: "#0F172A",
              boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
            }}
            formatter={(value, name) => [
              formatMillionVnd(Number(value)),
              name === "revenue" ? "Doanh thu" : "Lợi nhuận ròng",
            ]}
          />
          <Bar
            dataKey="revenue"
            name="revenue"
            fill="#166534"
            radius={[4, 4, 0, 0]}
            maxBarSize={26}
          />
          <Bar
            dataKey="profit"
            name="profit"
            fill="#F59E0B"
            radius={[4, 4, 0, 0]}
            maxBarSize={26}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
