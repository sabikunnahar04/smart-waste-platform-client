
"use client";

import { Suspense, useEffect, useState } from "react";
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
  Bell,
} from "lucide-react";
import { apiRequest } from "@/lib/api";

const menuItems = [
  { title: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { title: "Request Pickup", href: "/dashboard/request-pickup", icon: PlusCircle },
  { title: "My Requests", href: "/dashboard/requests", icon: ClipboardList },
  { title: "Payments", href: "/dashboard/payments", icon: CreditCard },
  { title: "My Profile", href: "/dashboard/profile", icon: UserRound },
];

// Notification Bell
function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  // Automatically Fetch Notifications
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const result = await apiRequest("/notifications");

        setNotifications(
          Array.isArray(result.data) ? result.data : []
        );
      } catch (error) {
        console.error("Notification Error:", error.message);
      }
    };

    fetchNotifications();

    const interval = setInterval(fetchNotifications, 10000);

    return () => clearInterval(interval);
  }, []);

  // Toggle Notification Panel
  const handleToggle = async () => {
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);

    if (nextOpen) {
      setLoading(true);
      setError("");

      try {
        const result = await apiRequest("/notifications");

        setNotifications(
          Array.isArray(result.data) ? result.data : []
        );
      } catch (error) {
        setError(error.message || "Failed to load notifications.");
      } finally {
        setLoading(false);
      }
    }
  };

  // Mark Notification as Read
  const handleRead = async (notification) => {
    if (notification.isRead) return;

    try {
      await apiRequest(
        `/notifications/${notification._id}/read`,
        { method: "PATCH" }
      );

      setNotifications((previous) =>
        previous.map((item) =>
          item._id === notification._id
            ? { ...item, isRead: true }
            : item
        )
      );
    } catch (error) {
      setError(error.message || "Failed to update notification.");
    }
  };

  return (
    <div className="relative">
      <button
        onClick={handleToggle}
        className="relative rounded-lg p-2 text-gray-600 transition hover:bg-green-50 hover:text-green-800"
        aria-label="Notifications"
      >
        <Bell className="size-6" />

        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-12 z-100 w-80 max-w-80 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <h3 className="font-semibold text-gray-800">
              Notifications
            </h3>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-md p-1 text-gray-500 hover:bg-gray-100"
              aria-label="Close notifications"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {loading ? (
              <p className="p-5 text-center text-sm text-gray-500">
                Loading notifications...
              </p>
            ) : error ? (
              <p className="p-5 text-center text-sm text-red-500">
                {error}
              </p>
            ) : notifications.length === 0 ? (
              <p className="p-5 text-center text-sm text-gray-500">
                No notifications yet.
              </p>
            ) : (
              notifications.map((notification) => (
                <button
                  key={notification._id}
                  onClick={() => handleRead(notification)}
                  className={`block w-full border-b px-4 py-3 text-left transition hover:bg-green-50 ${
                    notification.isRead ? "bg-white" : "bg-green-50"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {!notification.isRead && (
                      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-green-600" />
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-gray-800">
                        {notification.title}
                      </p>

                      <p className="mt-1 wrap-break-word text-xs leading-5 text-gray-600">
                        {notification.message}
                      </p>

                      <p className="mt-2 text-xs text-gray-400">
                        {new Date(notification.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>

          <div className="border-t px-4 py-2">
            <p className="text-center text-xs text-gray-400">
              {unreadCount} unread notification(s)
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function CustomerLayoutContent({ children }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Dashboard Navbar */}
      <header className="sticky top-16 z-40 flex h-16 items-center justify-between border-b bg-white px-4 md:hidden">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 font-bold text-green-800"
        >
          <Recycle className="size-6" />
          Smart Waste
        </Link>

        <div className="flex items-center gap-2">
          <NotificationBell />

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
        </div>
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
          {/* Desktop Notification */}
          <div className="hidden items-center justify-end border-b bg-white px-6 py-3 md:flex">
            <NotificationBell />
          </div>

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
