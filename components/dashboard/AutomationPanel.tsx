"use client";

import { CheckCircle2, Clock4, Zap } from "lucide-react";

import { useBilling } from "@/components/providers/BillingProvider";
import { Card } from "@/components/shared/Card";

export function AutomationPanel() {
  const { automations } = useBilling();

  return (
    <Card
      title="Automation Control"
      description="Operational rules powering collections and forecasting."
      action={
        <button className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accentMuted">
          <Zap className="h-3.5 w-3.5" />
          Launch flow
        </button>
      }
      className="bg-surface/80"
    >
      <ul className="space-y-4 text-sm text-slate-300">
        {automations.map((rule) => (
          <li
            key={rule.id}
            className="rounded-2xl border border-white/5 bg-white/5 p-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-white">{rule.name}</h3>
              <span className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent">
                {rule.active ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Active
                  </>
                ) : (
                  <>
                    <Clock4 className="h-3.5 w-3.5" />
                    Paused
                  </>
                )}
              </span>
            </div>
            <p className="mt-2 leading-relaxed text-slate-400">{rule.description}</p>
            <div className="mt-3 grid gap-2 text-xs text-slate-400 sm:grid-cols-2">
              <div>
                <p className="font-semibold text-slate-300">Trigger</p>
                <p>{rule.trigger}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-300">Action</p>
                <p>{rule.action}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
