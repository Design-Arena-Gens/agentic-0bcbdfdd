"use client";

import clsx from "clsx";

const colors: Record<string, string> = {
  paid: "bg-success/15 text-success border-success/30",
  sent: "bg-accent/15 text-accent border-accent/40",
  scheduled: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
  overdue: "bg-danger/15 text-danger border-danger/40",
  draft: "bg-slate-500/15 text-slate-300 border-slate-500/30"
};

export function StatusPill({ status }: { status: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold capitalize tracking-wide",
        colors[status] ?? "bg-white/10 text-white border-white/10"
      )}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
