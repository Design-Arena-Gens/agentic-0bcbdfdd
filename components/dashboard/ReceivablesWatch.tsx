"use client";

import { format } from "date-fns";
import { AlertTriangle, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { useBilling } from "@/components/providers/BillingProvider";
import { Card } from "@/components/shared/Card";
import { StatusPill } from "@/components/shared/StatusPill";
import { formatCurrency } from "@/lib/utils";

export function ReceivablesWatch() {
  const { invoices, getClientById } = useBilling();

  const prioritized = [...invoices]
    .filter((invoice) => invoice.status !== "paid")
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 6);

  return (
    <Card
      title="Receivables Watchlist"
      description="Invoices requiring attention ordered by urgency."
      action={
        <Link
          href="/invoices"
          className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accentMuted"
        >
          View all
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      }
      className="bg-surface/80"
    >
      <div className="space-y-4">
        {prioritized.map((invoice, index) => {
          const client = getClientById(invoice.clientId);
          return (
            <div
              key={invoice.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/5 px-4 py-3"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <StatusPill status={invoice.status} />
                  <span className="truncate text-sm text-slate-300">
                    {client?.company ?? "Unknown client"}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-white">
                  {invoice.number} · {formatCurrency(invoice.amount)}
                </p>
                <p className="text-xs text-slate-400">
                  Due {format(new Date(invoice.dueDate), "PPP")}
                </p>
              </div>
              {invoice.status === "overdue" ? (
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-danger/20 text-danger">
                  <AlertTriangle className="h-5 w-5" />
                </span>
              ) : (
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Priority {index + 1}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
