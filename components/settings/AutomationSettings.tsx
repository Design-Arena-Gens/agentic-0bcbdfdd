"use client";

import { useState } from "react";
import { Gauge, BellRing, Bot, ShieldCheck } from "lucide-react";

import { Card } from "@/components/shared/Card";

export function AutomationSettings() {
  const [config, setConfig] = useState({
    autoCollect: true,
    reminderCadence: "adaptive",
    fraudShield: true
  });

  return (
    <Card
      title="Automation Programs"
      description="Fine-tune the AI agents orchestrating collections."
      className="bg-surface/80"
    >
      <div className="space-y-4 text-sm text-slate-300">
        <label className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/5 p-4">
          <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/15 text-accent">
            <Bot className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-white">Auto-collect orchestration</p>
              <input
                type="checkbox"
                checked={config.autoCollect}
                onChange={(event) =>
                  setConfig((prev) => ({ ...prev, autoCollect: event.target.checked }))
                }
                className="h-5 w-5 rounded border border-slate-500 bg-transparent"
              />
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Trigger smart routing to ACH, cards, or real-time payments based on client
              behavior.
            </p>
          </div>
        </label>

        <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/15 text-accent">
              <BellRing className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="font-semibold text-white">Reminder cadence</p>
              <p className="text-xs text-slate-400">
                Choose escalation sequencing for payment nudges.
              </p>
            </div>
          </div>
          <div className="mt-3 grid gap-3 text-xs text-slate-400 sm:grid-cols-3">
            {["manual", "scheduled", "adaptive"].map((value) => (
              <label
                key={value}
                className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-slate-300 hover:border-accent/40"
              >
                <span className="capitalize">{value}</span>
                <input
                  type="radio"
                  name="reminderCadence"
                  value={value}
                  checked={config.reminderCadence === value}
                  onChange={(event) =>
                    setConfig((prev) => ({
                      ...prev,
                      reminderCadence: event.target.value
                    }))
                  }
                />
              </label>
            ))}
          </div>
        </div>

        <label className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/5 p-4">
          <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/15 text-accent">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-white">Fraud shield</p>
              <input
                type="checkbox"
                checked={config.fraudShield}
                onChange={(event) =>
                  setConfig((prev) => ({ ...prev, fraudShield: event.target.checked }))
                }
                className="h-5 w-5 rounded border border-slate-500 bg-transparent"
              />
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Adaptive risk scoring for new payers and unusual invoice activity.
            </p>
          </div>
        </label>

        <div className="rounded-2xl border border-accent/30 bg-accent/10 p-4 text-xs text-accent">
          <div className="flex items-center gap-2 font-semibold uppercase tracking-wide">
            <Gauge className="h-4 w-4" />
            Automation health: Optimal
          </div>
          <p className="mt-2 text-accent/80">
            Adjusting reminder cadence to adaptive yields the lowest DSO across all
            client segments.
          </p>
        </div>
      </div>
    </Card>
  );
}
