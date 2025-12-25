"use client";

import { Lightbulb, Sparkles, TrendingUp } from "lucide-react";

import { Card } from "@/components/shared/Card";

const insights = [
  {
    id: "insight-cadence",
    icon: Sparkles,
    headline: "Automated reminders increased open rate by 28%",
    body: "AI cadence experiment C-12 outperforms baseline. Apply sequence to all invoices due within 14 days."
  },
  {
    id: "insight-dso",
    icon: TrendingUp,
    headline: "DSO trending down 1.3 days",
    body: "Accelerated collections from UpTech Labs and Aurora Creative improved overall cash velocity."
  },
  {
    id: "insight-discount",
    icon: Lightbulb,
    headline: "Suggested incentive",
    body: "Offer 3% early payment discount to Nova Analytics to recover overdue balance without escalation."
  }
];

export function SignalsFeed() {
  return (
    <Card
      title="AI Signals"
      description="Contextual insights to accelerate revenue operations."
      className="bg-surface/80"
    >
      <ul className="space-y-4">
        {insights.map((insight) => {
          const Icon = insight.icon;
          return (
            <li
              key={insight.id}
              className="flex gap-4 rounded-2xl border border-white/5 bg-white/5 p-4"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{insight.headline}</p>
                <p className="mt-1 text-xs text-slate-400">{insight.body}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
