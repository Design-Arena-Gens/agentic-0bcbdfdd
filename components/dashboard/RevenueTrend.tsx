"use client";

import { useMemo } from "react";
import { format, subMonths } from "date-fns";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import { useBilling } from "@/components/providers/BillingProvider";
import { Card } from "@/components/shared/Card";
import { formatCurrency } from "@/lib/utils";

export function RevenueTrend() {
  const { invoices } = useBilling();

  const data = useMemo(() => {
    const months = Array.from({ length: 6 }).map((_, index) =>
      subMonths(new Date(), 5 - index)
    );

    return months.map((date) => {
      const monthKey = format(date, "yyyy-MM");
      const collected = invoices
        .filter(
          (invoice) =>
            invoice.status === "paid" &&
            format(new Date(invoice.updatedAt), "yyyy-MM") === monthKey
        )
        .reduce((acc, invoice) => acc + invoice.amount, 0);

      const projected = invoices
        .filter(
          (invoice) =>
            ["sent", "scheduled"].includes(invoice.status) &&
            format(new Date(invoice.dueDate), "yyyy-MM") === monthKey
        )
        .reduce((acc, invoice) => acc + invoice.amount, 0);

      const overdue = invoices
        .filter(
          (invoice) =>
            invoice.status === "overdue" &&
            format(new Date(invoice.dueDate), "yyyy-MM") === monthKey
        )
        .reduce((acc, invoice) => acc + invoice.amount, 0);

      return {
        name: format(date, "MMM"),
        collected,
        pipeline: projected + overdue
      };
    });
  }, [invoices]);

  return (
    <Card
      title="Revenue Trajectory"
      description="Actual vs projected collections with AI-adjusted pipeline outlook."
      className="col-span-1 overflow-hidden bg-surface/80 xl:col-span-2"
    >
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 20, right: 20, bottom: 0, left: 0 }}
          >
            <defs>
              <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.7} />
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorPipeline" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#818cf8" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.15)" />
            <XAxis
              dataKey="name"
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#94a3b8"
              tickFormatter={(value) => formatCurrency(value).replace("$", "$ ")}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              cursor={{ stroke: "rgba(34, 211, 238, 0.2)", strokeWidth: 2 }}
              contentStyle={{
                background: "rgba(15, 23, 42, 0.85)",
                borderRadius: "1rem",
                border: "1px solid rgba(148, 163, 184, 0.2)",
                color: "#e2e8f0"
              }}
              formatter={(value: number) => formatCurrency(value)}
            />
            <Area
              type="monotone"
              dataKey="collected"
              stroke="#22d3ee"
              strokeWidth={2.4}
              fillOpacity={1}
              fill="url(#colorCollected)"
              name="Collected"
            />
            <Area
              type="monotone"
              dataKey="pipeline"
              stroke="#818cf8"
              strokeWidth={2.4}
              fillOpacity={1}
              fill="url(#colorPipeline)"
              name="AI Pipeline"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
