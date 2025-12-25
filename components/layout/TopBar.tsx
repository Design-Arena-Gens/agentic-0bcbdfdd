"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, Sparkles, BellDot } from "lucide-react";

import { useBilling } from "@/components/providers/BillingProvider";
import { formatCurrency } from "@/lib/utils";

const breadcrumbsMap: Record<string, string> = {
  "/": "Dashboard",
  "/invoices": "Invoices",
  "/clients": "Clients",
  "/settings": "Settings"
};

export function TopBar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const { metrics } = useBilling();

  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/5 bg-surface/70 backdrop-blur-xl lg:left-72">
      <div className="flex items-center gap-4 px-4 py-4 sm:px-8">
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white transition hover:border-accent/60 hover:bg-accent/20 lg:hidden"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden flex-1 items-center rounded-xl border border-white/5 bg-white/5 px-4 py-2 text-sm text-slate-300 shadow-inner transition focus-within:border-accent/60 focus-within:text-white sm:flex">
          <Search className="mr-2 h-4 w-4 text-slate-400" />
          <input
            className="flex-1 bg-transparent outline-none placeholder:text-slate-500"
            placeholder="Search invoices, clients, automations..."
          />
        </div>

        <div className="ml-auto flex items-center gap-3 text-sm text-slate-400">
          <div className="hidden flex-col text-right sm:flex">
            <span className="text-xs uppercase tracking-wide text-slate-500">
              Receivables
            </span>
            <span className="text-sm font-semibold text-white">
              {formatCurrency(metrics.totalReceivables)}
            </span>
          </div>
          <Link
            href="/invoices"
            className="hidden flex-col text-right sm:flex"
          >
            <span className="text-xs uppercase tracking-wide text-slate-500">
              Overdue
            </span>
            <span className="text-sm font-semibold text-warning">
              {metrics.overdueCount}
            </span>
          </Link>
          <button
            type="button"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white transition hover:border-accent/60 hover:bg-accent/20"
            aria-label="Notifications"
          >
            <BellDot className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-slate-950">
              3
            </span>
          </button>
          <Link
            href="/settings"
            className="inline-flex items-center gap-2 rounded-xl border border-accent/40 bg-accent/20 px-4 py-2 text-sm font-semibold text-accent transition hover:border-accent hover:bg-accent/30"
          >
            <Sparkles className="h-4 w-4" />
            AI Assist
          </Link>
        </div>
      </div>
      <div className="border-t border-white/5 bg-white/5 px-4 py-2 text-xs uppercase tracking-wide text-slate-400 sm:px-8">
        {breadcrumbsMap[pathname] ?? "Overview"}
      </div>
    </header>
  );
}
