"use client";

import { Menu, Bell, Maximize2 } from "lucide-react";

export default function Header({ collapsed, setCollapsed }) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 sticky top-0 z-40 flex items-center justify-between px-6 shrink-0">
      {/* LEFT */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          <Menu className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        <button className="relative p-2 hover:bg-gray-100 rounded-lg">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full" />
        </button>

        <button className="p-2 hover:bg-gray-100 rounded-lg">
          <Maximize2 className="w-5 h-5 text-gray-600" />
        </button>

        <div className="w-9 h-9 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-semibold text-sm">
          JD
        </div>
      </div>
    </header>
  );
}
