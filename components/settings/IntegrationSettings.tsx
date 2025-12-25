"use client";

import { useState } from "react";
import { Building, Database, GitBranch } from "lucide-react";

import { Card } from "@/components/shared/Card";

const catalogs = [
  {
    id: "stripe",
    name: "Stripe",
    description: "Payment gateway with adaptive retry logic.",
    icon: Building
  },
  {
    id: "netsuite",
    name: "NetSuite",
    description: "Sync invoices and ledger entries to ERP.",
    icon: Database
  },
  {
    id: "salesforce",
    name: "Salesforce",
    description: "Align collections with pipeline health.",
    icon: GitBranch
  }
];

export function IntegrationSettings() {
  const [connected, setConnected] = useState<string[]>(["stripe", "salesforce"]);

  const toggle = (id: string) => {
    setConnected((prev) =>
      prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]
    );
  };

  return (
    <Card
      title="Integrations"
      description="Connect data sources to power smart billing intelligence."
      className="bg-surface/80"
    >
      <ul className="space-y-3 text-sm text-slate-300">
        {catalogs.map((integration) => {
          const Icon = integration.icon;
          const isConnected = connected.includes(integration.id);
          return (
            <li
              key={integration.id}
              className="flex items-start justify-between gap-4 rounded-2xl border border-white/5 bg-white/5 p-4"
            >
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-base font-semibold text-white">{integration.name}</p>
                  <p className="text-xs text-slate-400">{integration.description}</p>
                </div>
              </div>
              <button
                onClick={() => toggle(integration.id)}
                className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 hover:border-accent/40 hover:text-accent"
              >
                {isConnected ? "Disconnect" : "Connect"}
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
