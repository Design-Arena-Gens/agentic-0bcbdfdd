"use client";

import { useState } from "react";
import { addDays, formatISO } from "date-fns";
import { z } from "zod";

import { useBilling } from "@/components/providers/BillingProvider";
import { Card } from "@/components/shared/Card";
import { generateId } from "@/lib/utils";

const schema = z.object({
  clientId: z.string().min(1),
  amount: z
    .string()
    .transform((value) => Number(value.replace(/[^0-9.]/g, "")))
    .refine((value) => value > 0, "Amount must be greater than zero"),
  dueDate: z.string().min(1),
  autoCollect: z.boolean(),
  autoRemind: z.boolean(),
  notes: z.string().optional()
});

export function NewInvoiceForm() {
  const { clients, addInvoice } = useBilling();
  const [formError, setFormError] = useState<string | null>(null);
  const [form, setForm] = useState({
    clientId: clients[0]?.id ?? "",
    amount: "3200",
    dueDate: formatISO(addDays(new Date(), 15), { representation: "date" }),
    autoCollect: true,
    autoRemind: true,
    notes: ""
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const target = event.target;
    const { name } = target;
    const nextValue =
      target instanceof HTMLInputElement && target.type === "checkbox"
        ? target.checked
        : target.value;
    setForm((prev) => ({
      ...prev,
      [name]: nextValue
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const parsed = schema.safeParse({
      ...form,
      autoCollect: Boolean(form.autoCollect),
      autoRemind: Boolean(form.autoRemind)
    });

    if (!parsed.success) {
      setFormError(parsed.error.errors[0]?.message ?? "Invalid input");
      return;
    }

    const nowIso = formatISO(new Date());
    addInvoice({
      id: generateId("inv"),
      clientId: parsed.data.clientId,
      number: `INV-${Math.floor(Math.random() * 900000 + 100000)}`,
      issueDate: nowIso,
      dueDate: parsed.data.dueDate,
      status: "sent",
      amount: parsed.data.amount,
      currency: "USD",
      autoCollect: parsed.data.autoCollect,
      autoRemind: parsed.data.autoRemind,
      notes: form.notes,
      createdAt: nowIso,
      updatedAt: nowIso,
      items: [
        {
          id: generateId("item"),
          description: "Professional services",
          quantity: 1,
          rate: parsed.data.amount,
          total: parsed.data.amount
        }
      ]
    });

    setForm((prev) => ({
      ...prev,
      amount: "",
      notes: ""
    }));
  };

  return (
    <Card
      title="Create Invoice"
      description="Generate a new billing record with automation defaults."
      className="bg-surface/80"
    >
      <form onSubmit={handleSubmit} className="grid gap-4 text-sm text-slate-300">
        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-500">
            Client
          </span>
          <select
            name="clientId"
            value={form.clientId}
            onChange={handleChange}
            className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 focus:border-accent/50 focus:outline-none"
          >
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.company}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-wide text-slate-500">
              Amount (USD)
            </span>
            <input
              type="number"
              name="amount"
              min={0}
              step={100}
              value={form.amount}
              onChange={handleChange}
              className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 focus:border-accent/50 focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-wide text-slate-500">
              Due date
            </span>
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 focus:border-accent/50 focus:outline-none"
            />
          </label>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/5 p-4 text-xs">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="autoCollect"
              checked={form.autoCollect}
              onChange={handleChange}
              className="h-4 w-4 rounded border border-slate-500 bg-transparent"
            />
            Enable auto-collection
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="autoRemind"
              checked={form.autoRemind}
              onChange={handleChange}
              className="h-4 w-4 rounded border border-slate-500 bg-transparent"
            />
            AI reminder cadence
          </label>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-500">
            Notes
          </span>
          <textarea
            name="notes"
            rows={3}
            value={form.notes}
            onChange={handleChange}
            className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 focus:border-accent/50 focus:outline-none"
            placeholder="Optional description, payment instructions..."
          />
        </label>

        {formError && (
          <p className="rounded-xl border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">
            {formError}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-xl border border-accent/40 bg-accent/20 px-4 py-2 text-sm font-semibold text-accent transition hover:border-accent hover:bg-accent/30"
        >
          Save Invoice
        </button>
      </form>
    </Card>
  );
}
