
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  PlusCircle,
  ClipboardList,
  CreditCard,
  UserRound,
  Menu,
  X,
  Recycle,
  Home,
} from "lucide-react";

const menuItems = [
  { title: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { title: "Request Pickup", href: "/dashboard/request-pickup", icon: PlusCircle },
  { title: "My Requests", href: "/dashboard/requests", icon: ClipboardList },
  { title: "Payments", href: "/dashboard/payments", icon: CreditCard },
  { title: "My Profile", href: "/dashboard/profile", icon: UserRound },
];

function CustomerLayoutContent({ children }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-gray-50">
      <div className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between bg-white px-4 py-3 shadow-sm lg:hidden">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Recycle className="h-7 w-7 text-green-700" />
          <span className="text-lg font-bold text-green-800">Smart Waste</span>
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 shrink-0 flex-col border-r bg-white transition-transform duration-300 lg:sticky lg:z-30 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center gap-3 border-b px-6">
          <Recycle className="h-8 w-8 text-green-700" />
          <div>
            <h2 className="text-lg font-bold text-green-800">Smart Waste</h2>
            <p className="text-xs text-gray-500">Customer Panel</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Menu
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                pathname.startsWith(item.href + "/"));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-green-100 text-green-800"
                    : "text-gray-600 hover:bg-gray-100 hover:text-green-800"
                }`}
              >
                <Icon size={20} />
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="border-t p-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-green-800"
          >
            <Home size={20} />
            Back to Home
          </Link>
        </div>
      </aside>

      <main className="min-w-0 flex-1 pt-14 lg:pt-0">
        {children}
      </main>
    </div>
  );
}

export default function CustomerLayout({ children }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <CustomerLayoutContent>{children}</CustomerLayoutContent>
    </Suspense>
  );
}
