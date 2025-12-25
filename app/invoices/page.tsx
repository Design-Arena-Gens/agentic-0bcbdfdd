"use client";

import { NewInvoiceForm } from "@/components/invoices/NewInvoiceForm";
import { InvoicesTable } from "@/components/invoices/InvoicesTable";

export default function InvoicesPage() {
  return (
    <div className="space-y-8">
      <header className="rounded-3xl border border-white/5 bg-white/5 p-8">
        <h1 className="text-3xl font-semibold text-white">Invoices</h1>
        <p className="mt-2 text-sm text-slate-300">
          Manage billing documents, automate reminders, and monitor payment status in
          real time.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <NewInvoiceForm />
        <InvoicesTable />
      </div>
    </div>
  );
}
