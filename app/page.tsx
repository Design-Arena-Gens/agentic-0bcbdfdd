"use client";

import { MetricGrid } from "@/components/dashboard/MetricGrid";
import { RevenueTrend } from "@/components/dashboard/RevenueTrend";
import { ReceivablesWatch } from "@/components/dashboard/ReceivablesWatch";
import { AutomationPanel } from "@/components/dashboard/AutomationPanel";
import { SignalsFeed } from "@/components/dashboard/SignalsFeed";
import { ActivityLog } from "@/components/dashboard/ActivityLog";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-accent/40 bg-gradient-to-r from-accent/10 via-transparent to-transparent p-8 shadow-glow">
        <h1 className="text-3xl font-semibold text-white sm:text-4xl">
          Smart Billing Command Center
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Monitor cash flow, automate collections, and unlock AI forecasting in one
          cohesive workspace built for modern finance teams.
        </p>
      </section>

      <MetricGrid />

      <div className="grid gap-6 xl:grid-cols-3">
        <RevenueTrend />
        <ReceivablesWatch />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AutomationPanel />
        <SignalsFeed />
      </div>

      <ActivityLog />
    </div>
  );
}
