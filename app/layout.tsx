import type { Metadata } from "next";
import { Inter } from "next/font/google";
import clsx from "clsx";

import "./globals.css";
import { BillingProvider } from "@/components/providers/BillingProvider";
import { Shell } from "@/components/layout/Shell";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Smart Billing Suite",
  description: "AI-assisted billing platform for invoices, clients, and revenue insights."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={clsx(
          inter.className,
          "bg-background text-slate-100 antialiased selection:bg-accent selection:text-slate-950"
        )}
      >
        <BillingProvider>
          <Shell>{children}</Shell>
        </BillingProvider>
      </body>
    </html>
  );
}
