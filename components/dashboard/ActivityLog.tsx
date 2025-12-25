"use client";

import { formatDistanceToNow } from "date-fns";
import { CheckCheck, MailCheck, PenTool } from "lucide-react";

import { useBilling } from "@/components/providers/BillingProvider";
import { Card } from "@/components/shared/Card";
import { StatusPill } from "@/components/shared/StatusPill";

const icons = {
  paid: CheckCheck,
  sent: MailCheck,
  scheduled: PenTool,
  overdue: PenTool,
  draft: PenTool
} as const;

export function ActivityLog() {
  const { invoices, getClientById } = useBilling();
  const recent = [...invoices]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 6);

  return (
    <Card
      title="Activity Stream"
      description="Latest billing events synchronized across automations."
      className="bg-surface/80"
    >
      <ul className="space-y-3 text-sm text-slate-300">
        {recent.map((invoice) => {
          const Icon = icons[invoice.status] ?? PenTool;
          const client = getClientById(invoice.clientId);
          return (
            <li
              key={invoice.id}
              className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/5 p-4"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                <Icon className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <p className="font-semibold text-white">{invoice.number}</p>
                  <StatusPill status={invoice.status} />
                </div>
                <p className="text-xs text-slate-400">
                  {client?.company ?? "Unknown"} · Updated{" "}
                  {formatDistanceToNow(new Date(invoice.updatedAt), { addSuffix: true })}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
