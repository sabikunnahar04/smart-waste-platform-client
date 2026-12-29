
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Tags,
  MapPin,
  Users,
  ClipboardList,
  Menu,
  X,
  Recycle,
  LogOut,
  Bell,
} from "lucide-react";

import { apiRequest } from "@/lib/api";

const menuItems = [
  {
    title: "Overview",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Categories",
    href: "/admin/categories",
    icon: Tags,
  },
  {
    title: "Areas",
    href: "/admin/areas",
    icon: MapPin,
  },
  {
    title: "Operators",
    href: "/admin/operators",
    icon: Users,
  },
  {
    title: "Requests",
    href: "/admin/requests",
    icon: ClipboardList,
  },
];

// Notification Bell
function NotificationBell({
  notifications,
  isOpen,
  loading,
  error,
  onToggle,
  onRead,
}) {
  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="relative rounded-full p-2 text-gray-600 transition hover:bg-green-50 hover:text-green-800"
        aria-label="Notifications"
      >
        <Bell className="size-6" />

        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-red-500 text-xs font-semibold text-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-12 z-100 flex max-h-120 w-[calc(100vw-40px)] max-w-90 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl sm:w-90">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div>
              <h3 className="font-semibold text-gray-800">
                Notifications
              </h3>
              <p className="text-xs text-gray-500">
                You have {unreadCount} unread notifications
              </p>
            </div>

            <button
              onClick={onToggle}
              className="rounded-full p-1 text-gray-500 hover:bg-gray-100"
              aria-label="Close notifications"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <p className="p-6 text-center text-sm text-gray-500">
                Loading notifications...
              </p>
            ) : error ? (
              <p className="p-6 text-center text-sm text-red-500">
                {error}
              </p>
            ) : notifications.length === 0 ? (
              <p className="p-6 text-center text-sm text-gray-500">
                No notifications yet.
              </p>
            ) : (
              notifications.map((notification) => (
                <button
                  key={notification._id}
                  onClick={() => onRead(notification)}
                  className={`w-full border-b px-4 py-3 text-left transition hover:bg-green-50 ${
                    notification.isRead ? "bg-white" : "bg-green-50/70"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1 size-2 shrink-0 rounded-full ${
                        notification.isRead
                          ? "bg-gray-300"
                          : "bg-green-600"
                      }`}
                    />

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-gray-800">
                        {notification.title}
                      </p>

                      <p className="mt-1 wrap-break-word text-sm text-gray-600">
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
        </div>
      )}
    </div>
  );
}

function AdminLayoutContent({ children }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [notifications, setNotifications] = useState([]);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notificationLoading, setNotificationLoading] = useState(false);
  const [notificationError, setNotificationError] = useState("");

  // Fetch Notifications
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
  const handleNotificationToggle = async () => {
    if (isNotificationOpen) {
      setIsNotificationOpen(false);
      return;
    }

    setIsNotificationOpen(true);
    setNotificationLoading(true);
    setNotificationError("");

    try {
      const result = await apiRequest("/notifications");

      setNotifications(
        Array.isArray(result.data) ? result.data : []
      );
    } catch (error) {
      setNotificationError(error.message);
    } finally {
      setNotificationLoading(false);
    }
  };

  // Mark Notification as Read
  const handleNotificationRead = async (notification) => {
    if (notification.isRead) return;

    try {
      await apiRequest(
        `/notifications/${notification._id}/read`,
        {
          method: "PATCH",
        }
      );

      setNotifications((previous) =>
        previous.map((item) =>
          item._id === notification._id
            ? { ...item, isRead: true }
            : item
        )
      );
    } catch (error) {
      console.error("Notification Error:", error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-white px-4 md:hidden">
        <Link
          href="/admin/dashboard"
          className="flex items-center gap-2 font-bold text-green-800"
        >
          <Recycle className="size-6" />
          Smart Waste
        </Link>

        <div className="flex items-center gap-2">
          <NotificationBell
            notifications={notifications}
            isOpen={isNotificationOpen}
            loading={notificationLoading}
            error={notificationError}
            onToggle={handleNotificationToggle}
            onRead={handleNotificationRead}
          />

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
                Admin Panel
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
                (item.href !== "/admin/dashboard" &&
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

          {/* Desktop Notification Bell */}
          <div className="hidden items-center justify-end border-b bg-white px-6 py-3 md:flex">
            <NotificationBell
              notifications={notifications}
              isOpen={isNotificationOpen}
              loading={notificationLoading}
              error={notificationError}
              onToggle={handleNotificationToggle}
              onRead={handleNotificationRead}
            />
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  );
}
