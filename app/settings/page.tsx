"use client";

import { AutomationSettings } from "@/components/settings/AutomationSettings";
import { IntegrationSettings } from "@/components/settings/IntegrationSettings";
import { IntelligenceSnapshot } from "@/components/settings/IntelligenceSnapshot";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <header className="rounded-3xl border border-white/5 bg-white/5 p-8">
        <h1 className="text-3xl font-semibold text-white">Settings</h1>
        <p className="mt-2 text-sm text-slate-300">
          Configure automation guardrails, integrations, and AI performance thresholds.
        </p>
      </header>

      <IntelligenceSnapshot />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <AutomationSettings />
        <IntegrationSettings />
      </div>
    </div>
  );
}
