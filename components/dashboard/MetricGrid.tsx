"use client";

import { TrendingUp, BarChart3, Clock3, Percent, Wallet } from "lucide-react";

import { useBilling } from "@/components/providers/BillingProvider";
import { Card } from "@/components/shared/Card";
import { formatCurrency } from "@/lib/utils";

const metricsConfig = [
  {
    label: "Monthly Recurring Revenue",
    key: "mrr" as const,
    icon: Wallet,
    formatter: (value: number) => formatCurrency(value)
  },
  {
    label: "Forecast Next 30 Days",
    key: "forecastNext30" as const,
    icon: TrendingUp,
    formatter: (value: number) => formatCurrency(value)
  },
  {
    label: "Collection Rate",
    key: "collectionRate" as const,
    icon: Percent,
    formatter: (value: number) => `${value}%`
  },
  {
    label: "Average Days To Pay",
    key: "averageDaysToPay" as const,
    icon: Clock3,
    formatter: (value: number) => `${value} days`
  },
  {
    label: "Outstanding Receivables",
    key: "totalReceivables" as const,
    icon: BarChart3,
    formatter: (value: number) => formatCurrency(value)
  }
];

export function MetricGrid() {
  const { metrics } = useBilling();

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
      {metricsConfig.map(({ label, key, icon: Icon, formatter }) => (
        <Card key={key} className="justify-between bg-surface/80">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">
                {label}
              </p>
              <p className="mt-2 text-2xl font-semibold text-white">
                {formatter(metrics[key])}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <Icon className="h-6 w-6" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
