"use client";

import { useMemo } from "react";
import { format } from "date-fns";
import { Download, Mail, ReceiptText } from "lucide-react";

import { useBilling } from "@/components/providers/BillingProvider";
import { StatusPill } from "@/components/shared/StatusPill";
import { formatCurrency } from "@/lib/utils";

const statusOptions = [
  { value: "draft", label: "Draft" },
  { value: "scheduled", label: "Scheduled" },
  { value: "sent", label: "Sent" },
  { value: "overdue", label: "Overdue" },
  { value: "paid", label: "Paid" }
];

export function InvoicesTable() {
  const { invoices, getClientById, markInvoiceStatus } = useBilling();

  const sortedInvoices = useMemo(
    () =>
      [...invoices].sort(
        (a, b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime()
      ),
    [invoices]
  );

  return (
    <div className="overflow-hidden rounded-3xl border border-white/5 bg-surface/80 shadow-lg">
      <table className="min-w-full divide-y divide-white/5 text-sm">
        <thead className="bg-white/5 text-xs uppercase tracking-wide text-slate-400">
          <tr>
            <th className="px-6 py-4 text-left">Invoice</th>
            <th className="px-6 py-4 text-left">Client</th>
            <th className="px-6 py-4 text-left">Issued · Due</th>
            <th className="px-6 py-4 text-left">Amount</th>
            <th className="px-6 py-4 text-left">Status</th>
            <th className="px-6 py-4 text-left">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 text-slate-300">
          {sortedInvoices.map((invoice) => {
            const client = getClientById(invoice.clientId);
            return (
              <tr key={invoice.id} className="hover:bg-white/5">
                <td className="whitespace-nowrap px-6 py-4 font-semibold text-white">
                  {invoice.number}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-white">
                      {client?.company ?? "Unknown client"}
                    </span>
                    <span className="text-xs text-slate-500">{client?.email}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-xs text-slate-400">
                  <p>Issued {format(new Date(invoice.issueDate), "PPP")}</p>
                  <p>Due {format(new Date(invoice.dueDate), "PPP")}</p>
                </td>
                <td className="px-6 py-4 font-semibold text-white">
                  {formatCurrency(invoice.amount)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-2">
                    <StatusPill status={invoice.status} />
                    <select
                      className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs focus:border-accent/50 focus:outline-none"
                      value={invoice.status}
                      onChange={(event) =>
                        markInvoiceStatus(invoice.id, event.target.value as typeof invoice.status)
                      }
                    >
                      {statusOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-xs text-accent">
                    <button className="inline-flex items-center gap-1 rounded-lg border border-accent/40 bg-accent/20 px-3 py-2 font-semibold hover:bg-accent/30">
                      <Mail className="h-4 w-4" />
                      Send
                    </button>
                    <button className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 font-semibold text-slate-200 hover:border-accent/40 hover:text-accent">
                      <Download className="h-4 w-4" />
                      PDF
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {sortedInvoices.length === 0 && (
        <div className="p-8 text-center text-sm text-slate-400">
          No invoices yet. Create your first billing document to get started.
        </div>
      )}
    </div>
  );
}
