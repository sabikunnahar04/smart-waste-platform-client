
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
  LogOut,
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
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Second Navbar - Customer Dashboard */}
      <header className="sticky top-16 z-40 flex h-16 items-center justify-between border-b bg-white px-4 md:hidden">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 font-bold text-green-800"
        >
          <Recycle className="size-6" />
          Smart Waste
        </Link>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-md p-2 hover:bg-gray-100"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? (
            <X className="size-6" />
          ) : (
            <Menu className="size-6" />
          )}
        </button>
      </header>

      <div className="flex">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 md:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-white transition-transform duration-300 md:sticky md:top-0 md:h-screen md:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Logo */}
          <div className="flex h-16 items-center gap-3 border-b px-6">
            <Recycle className="size-7 text-green-700" />

            <div>
              <h2 className="font-bold text-green-900">
                Smart Waste
              </h2>
              <p className="text-xs text-gray-500">
                Customer Panel
              </p>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="ml-auto rounded-md p-1 hover:bg-gray-100 md:hidden"
              aria-label="Close sidebar"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2 overflow-y-auto p-4">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Main Menu
            </p>

            {menuItems.map((item) => {
              const Icon = item.icon;

              const active =
                pathname === item.href ||
                (item.href !== "/dashboard" &&
                  pathname.startsWith(item.href + "/"));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-green-700 text-white shadow-sm"
                      : "text-gray-600 hover:bg-green-50 hover:text-green-800"
                  }`}
                >
                  <Icon className="size-5" />
                  {item.title}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Section */}
          <div className="border-t p-4">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100"
            >
              <LogOut className="size-5" />
              Back to Home
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">
          {children}
        </main>
      </div>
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
