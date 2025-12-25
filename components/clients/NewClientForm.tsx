"use client";

import { useState } from "react";
import { z } from "zod";

import { useBilling } from "@/components/providers/BillingProvider";
import { Card } from "@/components/shared/Card";
import { generateId } from "@/lib/utils";

const schema = z.object({
  company: z.string().min(2),
  name: z.string().min(2),
  email: z.string().email(),
  billingAddress: z.string().optional(),
  paymentTermsDays: z
    .string()
    .optional()
    .transform((value) => (value ? Number(value) : undefined))
    .refine((value) => value === undefined || value >= 0, "Terms must be positive"),
  vatId: z.string().optional()
});

export function NewClientForm() {
  const { addClient } = useBilling();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    company: "",
    name: "",
    email: "",
    billingAddress: "",
    paymentTermsDays: "",
    vatId: ""
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.errors[0]?.message ?? "Invalid input");
      return;
    }

    const now = new Date().toISOString();
    addClient({
      id: generateId("client"),
      company: parsed.data.company,
      name: parsed.data.name,
      email: parsed.data.email,
      billingAddress: parsed.data.billingAddress,
      paymentTermsDays: parsed.data.paymentTermsDays,
      vatId: parsed.data.vatId,
      avatarColor: `hsl(${Math.floor(Math.random() * 360)}, 90%, 70%)`,
      createdAt: now
    });

    setForm({
      company: "",
      name: "",
      email: "",
      billingAddress: "",
      paymentTermsDays: "",
      vatId: ""
    });
  };

  return (
    <Card
      title="Add Client"
      description="Capture billing details to activate automation presets."
      className="bg-surface/80"
    >
      <form onSubmit={handleSubmit} className="grid gap-4 text-sm text-slate-300">
        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-500">
            Company
          </span>
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 focus:border-accent/50 focus:outline-none"
            placeholder="Acme Corp"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-500">
            Contact name
          </span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 focus:border-accent/50 focus:outline-none"
            placeholder="Jordan Smith"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-500">
            Email
          </span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 focus:border-accent/50 focus:outline-none"
            placeholder="finance@acme.com"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-500">
            Billing address
          </span>
          <textarea
            name="billingAddress"
            value={form.billingAddress}
            onChange={handleChange}
            rows={3}
            className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 focus:border-accent/50 focus:outline-none"
            placeholder="123 Market Street, City, Country"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-wide text-slate-500">
              Payment terms (days)
            </span>
            <input
              type="number"
              min={0}
              name="paymentTermsDays"
              value={form.paymentTermsDays}
              onChange={handleChange}
              className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 focus:border-accent/50 focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-wide text-slate-500">
              VAT / Tax ID
            </span>
            <input
              name="vatId"
              value={form.vatId}
              onChange={handleChange}
              className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 focus:border-accent/50 focus:outline-none"
            />
          </label>
        </div>

        {error && (
          <p className="rounded-xl border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-xl border border-accent/40 bg-accent/20 px-4 py-2 text-sm font-semibold text-accent transition hover:border-accent hover:bg-accent/30"
        >
          Save Client
        </button>
      </form>
    </Card>
  );
}
