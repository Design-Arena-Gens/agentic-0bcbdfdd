"use client";

import clsx from "clsx";

export function Card({
  title,
  description,
  action,
  children,
  className
}: {
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={clsx(
        "flex flex-col rounded-3xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-black/10 transition hover:border-accent/40 hover:shadow-glow",
        className
      )}
    >
      {(title || description || action) && (
        <header className="mb-4 flex items-start gap-3">
          <div className="flex-1">
            {title && (
              <h2 className="text-lg font-semibold text-white">{title}</h2>
            )}
            {description && (
              <p className="mt-1 text-sm text-slate-400">{description}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
      )}
      {children}
    </section>
  );
}
