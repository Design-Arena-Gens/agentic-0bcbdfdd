"use client";

import { Sparkles, Target, TrendingUp } from "lucide-react";

import { useBilling } from "@/components/providers/BillingProvider";
import { Card } from "@/components/shared/Card";
import { formatCurrency } from "@/lib/utils";

export function IntelligenceSnapshot() {
  const { metrics } = useBilling();

  return (
    <Card
      title="Intelligence Snapshot"
      description="Model performance indicators derived from live billing data."
      className="bg-surface/80"
    >
      <dl className="grid gap-4 text-sm text-slate-300 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
          <dt className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-500">
            <Sparkles className="h-4 w-4 text-accent" />
            Forecast Accuracy
          </dt>
          <dd className="mt-2 text-2xl font-semibold text-white">94.2%</dd>
          <p className="mt-1 text-xs text-slate-500">
            Based on last 30 days of variance between projected and collected.
          </p>
        </div>
        <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
          <dt className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-500">
            <Target className="h-4 w-4 text-accent" />
            Upcoming Due
          </dt>
          <dd className="mt-2 text-2xl font-semibold text-white">
            {formatCurrency(metrics.upcomingDue)}
          </dd>
          <p className="mt-1 text-xs text-slate-500">
            Next 30 days of invoices with auto-collect turned on.
          </p>
        </div>
        <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
          <dt className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-500">
            <TrendingUp className="h-4 w-4 text-accent" />
            ARR
          </dt>
          <dd className="mt-2 text-2xl font-semibold text-white">
            {formatCurrency(metrics.arr)}
          </dd>
          <p className="mt-1 text-xs text-slate-500">
            Tailored to active subscription and usage-based agreements.
          </p>
        </div>
      </dl>
    </Card>
  );
}
