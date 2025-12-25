"use client";

import { useState } from "react";

import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

export function Shell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-transparent lg:flex">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="relative flex flex-1 flex-col lg:pl-72">
        <TopBar onMenuClick={() => setSidebarOpen(true)} />
        <main className="px-4 pb-10 pt-24 sm:px-8 lg:px-12">{children}</main>
      </div>
    </div>
  );
}
