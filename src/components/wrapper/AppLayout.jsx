"use client";

import { useState } from "react";
import Sidebar from "../Sidebar";
import Header from "../Header";

export default function AppLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar collapsed={collapsed} />

      <div
        className={`flex flex-col flex-1 min-w-0 transition-all duration-300 `}
      >
        <Header collapsed={collapsed} setCollapsed={setCollapsed} />

        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
