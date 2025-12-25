"use client";

import { ClientsTable } from "@/components/clients/ClientsTable";
import { NewClientForm } from "@/components/clients/NewClientForm";

export default function ClientsPage() {
  return (
    <div className="space-y-8">
      <header className="rounded-3xl border border-white/5 bg-white/5 p-8">
        <h1 className="text-3xl font-semibold text-white">Clients</h1>
        <p className="mt-2 text-sm text-slate-300">
          Consolidate client billing preferences and create AI-personalized collection
          journeys.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <ClientsTable />
        <NewClientForm />
      </div>
    </div>
  );
}
