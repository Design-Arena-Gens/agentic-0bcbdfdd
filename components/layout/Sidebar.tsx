"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import {
  CircleDollarSign,
  FileText,
  LayoutDashboard,
  Settings,
  Users
} from "lucide-react";

const navigation: Array<{ name: string; href: Route; icon: LucideIcon }> = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Invoices", href: "/invoices", icon: FileText },
  { name: "Clients", href: "/clients", icon: Users },
  { name: "Settings", href: "/settings", icon: Settings }
];

export function Sidebar({
  open,
  onClose
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      <div
        className={clsx(
          "fixed inset-0 z-40 bg-slate-900/70 backdrop-blur-sm transition opacity-0 pointer-events-none lg:hidden",
          open && "opacity-100 pointer-events-auto"
        )}
        onClick={onClose}
      />

      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-72 transform border-r border-white/5 bg-surface/90 p-6 shadow-glow backdrop-blur-xl transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <CircleDollarSign className="h-7 w-7" />
          </div>
          <div>
            <p className="text-lg font-semibold">Smart Billing</p>
            <p className="text-xs text-slate-400">Automated finance cockpit</p>
          </div>
        </div>

        <nav className="mt-10 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={clsx(
                  "group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
                  active
                    ? "bg-accent/15 text-accent"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="h-5 w-5 text-current transition group-hover:scale-105" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl bg-white/5 p-4 text-xs text-slate-400">
          <p className="font-semibold text-slate-200">Forecast Snapshot</p>
          <p className="mt-2 leading-relaxed">
            AI predicts a 12.4% increase in recurring revenue this quarter. Keep
            automations tuned for optimal cash flow.
          </p>
        </div>
      </aside>
    </>
  );
}
