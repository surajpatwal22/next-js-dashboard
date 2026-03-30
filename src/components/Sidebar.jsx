"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  Layers3,
  ShieldCheck,
  FileText,
  Scale,
  Settings,
  HelpCircle,
} from "lucide-react";

const menuGroups = [
  {
    title: "USER MANAGEMENT",
    items: [{ label: "Manage Users", icon: Users, href: "/manage-users" }],
  },
  {
    title: "TODO MANAGEMENT",
    items: [{ label: "Manage Todos", icon: Layers3, href: "/manage-todos" }],
  },
  {
    title: "OTHERS",
    items: [
      { label: "Settings", icon: Settings, href: "/settings" },
      { label: "Support", icon: HelpCircle, href: "/support" },
    ],
  },
];

export default function Sidebar({ collapsed }) {
  const pathname = usePathname();

  return (
    <aside
      className={`shrink-0 h-screen sticky top-0 bg-white border-r border-gray-200 transition-all duration-300 flex flex-col overflow-hidden ${
        collapsed ? "w-20" : "w-48"
      }`}
    >
      <div className="h-16 flex items-center px-6 border-b border-gray-200 shrink-0">
        {collapsed ? (
          <span className="font-bold text-lg">X</span>
        ) : (
          <div className="font-bold text-xl tracking-tight">Xashboard</div>
        )}
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-2 space-y-3 overflow-y-auto">
        <Link
          href="/"
          className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm ${
            pathname === "/"
              ? "text-blue-600 font-medium"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <LayoutDashboard className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Dashboard</span>}
        </Link>

        {menuGroups.map((group) => (
          <div key={group.title}>
            {!collapsed && (
              <div className="text-xs font-semibold text-gray-400 px-3 mb-0 tracking-wide">
                {group.title}
              </div>
            )}
            <div className="">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                      isActive
                        ? "text-blue-600 font-medium"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <item.icon className="w-5 h-5 shrink-0" />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
