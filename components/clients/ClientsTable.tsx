"use client";

import { Building2, Mail, MapPin } from "lucide-react";

import { useBilling } from "@/components/providers/BillingProvider";
import { Card } from "@/components/shared/Card";

export function ClientsTable() {
  const { clients } = useBilling();

  return (
    <Card
      title="Client Roster"
      description="Centralized profile view with billing configuration."
      className="bg-surface/80"
    >
      <ul className="space-y-3">
        {clients.map((client) => (
          <li
            key={client.id}
            className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/5 p-4"
          >
            <div
              className="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold text-slate-950"
              style={{ background: client.avatarColor ?? "#22d3ee" }}
            >
              {client.company
                .split(" ")
                .map((part) => part.at(0))
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <div className="flex-1 text-sm text-slate-300">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="text-base font-semibold text-white">{client.company}</p>
                {client.paymentTermsDays && (
                  <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-wide text-slate-400">
                    Net {client.paymentTermsDays}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Account owner · {client.name}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {client.email}
                </span>
                {client.billingAddress && (
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {client.billingAddress}
                  </span>
                )}
                {client.vatId && (
                  <span className="inline-flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    VAT {client.vatId}
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
      {clients.length === 0 && (
        <p className="mt-4 text-center text-sm text-slate-400">
          Add your first client to unlock personalized billing experiences.
        </p>
      )}
    </Card>
  );
}
