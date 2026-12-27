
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
    <div className="flex min-h-screen w-full bg-gray-50">
      {/* Mobile Header */}
      <div className="fixed left-0 top-0 z-40 flex h-14 w-full items-center justify-between border-b bg-white px-4 lg:hidden">
        <h2 className="text-lg font-bold text-[#245C45]">
          Operator Panel
        </h2>

        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 shrink-0 flex-col border-r bg-white transition-transform duration-300 lg:sticky lg:z-30 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b p-6">
          <h2 className="text-xl font-bold text-[#245C45]">
            Smart Waste
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Operator Panel
          </p>
        </div>

        <nav className="flex-1 space-y-2 p-4">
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
                    ? "bg-[#245C45] text-white"
                    : "text-gray-600 hover:bg-green-50 hover:text-[#245C45]"
                }`}
              >
                <Icon size={19} />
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
            <Home size={19} />
            Back to Home
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 pt-14 lg:pt-0">
        {children}
      </main>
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
