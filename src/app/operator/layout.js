
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  Recycle,
  Menu,
  X,
  Home,
} from "lucide-react";

const menuItems = [
  {
    title: "Overview",
    href: "/operator/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Assigned Requests",
    href: "/operator/requests",
    icon: ClipboardList,
  },
  {
    title: "Recycling",
    href: "/operator/recycling",
    icon: Recycle,
  },
];

function OperatorLayoutContent({ children }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Operator Mobile Navbar */}
      <header className="sticky top-16 z-40 flex h-16 items-center justify-between border-b bg-white px-4 lg:hidden">
        <Link
          href="/operator/dashboard"
          className="flex items-center gap-2 font-bold text-[#245C45]"
        >
          <Recycle className="size-6" />
          Smart Waste
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-md p-2 hover:bg-gray-100"
          aria-label="Toggle sidebar"
        >
          {isOpen ? (
            <X className="size-6" />
          ) : (
            <Menu className="size-6" />
          )}
        </button>
      </header>

      <div className="flex">

        {/* Mobile Overlay */}
        {isOpen && (
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center gap-3 border-b px-6">
            <Recycle className="size-7 text-[#245C45]" />

            <div>
              <h2 className="font-bold text-[#245C45]">
                Smart Waste
              </h2>

              <p className="text-xs text-gray-500">
                Operator Panel
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="ml-auto rounded-md p-1 hover:bg-gray-100 lg:hidden"
              aria-label="Close sidebar"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav className="flex-1 space-y-2 overflow-y-auto p-4">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Main Menu
            </p>

            {menuItems.map((item) => {
              const Icon = item.icon;

              const active =
                pathname === item.href ||
                (item.href !== "/operator/dashboard" &&
                  pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-[#245C45] text-white shadow-sm"
                      : "text-gray-600 hover:bg-green-50 hover:text-[#245C45]"
                  }`}
                >
                  <Icon className="size-5" />
                  {item.title}
                </Link>
              );
            })}
          </nav>

          <div className="border-t p-4">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-600 hover:bg-green-50 hover:text-[#245C45]"
            >
              <Home className="size-5" />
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

export default function OperatorLayout({ children }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
          Loading Operator Panel...
        </div>
      }
    >
      <OperatorLayoutContent>
        {children}
      </OperatorLayoutContent>
    </Suspense>
  );
}
