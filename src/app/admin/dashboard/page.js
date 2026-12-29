
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

import {
  Users,
  UserCheck,
  ClipboardList,
  Clock,
  CalendarCheck,
  CheckCircle,
  Weight,
  Recycle,
  Wallet,
  Loader2,
  MapPin,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";

const summaryCards = [
  { title: "Total Customers", key: "totalCustomers", icon: Users, color: "bg-blue-100 text-blue-700" },
  { title: "Total Operators", key: "totalOperators", icon: UserCheck, color: "bg-purple-100 text-purple-700" },
  { title: "Total Requests", key: "totalRequests", icon: ClipboardList, color: "bg-indigo-100 text-indigo-700" },
  { title: "Pending Requests", key: "pendingRequests", icon: Clock, color: "bg-yellow-100 text-yellow-700" },
  { title: "Scheduled Requests", key: "scheduledRequests", icon: CalendarCheck, color: "bg-orange-100 text-orange-700" },
  { title: "Completed Requests", key: "completedRequests", icon: CheckCircle, color: "bg-green-100 text-green-700" },
  { title: "Waste Collected", key: "totalWasteCollected", icon: Weight, color: "bg-teal-100 text-teal-700", suffix: " kg" },
  { title: "Recycled Waste", key: "totalRecycledWaste", icon: Recycle, color: "bg-emerald-100 text-emerald-700", suffix: " kg" },
  { title: "Total Revenue", key: "totalRevenue", icon: Wallet, color: "bg-pink-100 text-pink-700", prefix: "৳" },
];

const COLORS = ["#16a34a", "#2563eb", "#f59e0b", "#9333ea", "#ef4444", "#0891b2", "#db2777", "#65a30d"];

function EmptyChart({ message = "No data available yet" }) {
  return (
    <div className="flex h-70 items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50">
      <p className="text-sm text-gray-500">{message}</p>
    </div>
  );
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await apiRequest("/admin/dashboard");
        setStats(response.data);
      } catch (err) {
        setError(err.message || "Failed to load dashboard statistics!");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex items-center gap-3 text-green-700">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span className="font-medium">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="font-medium text-red-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-green-700 px-5 py-2 text-sm font-medium text-white hover:bg-green-800"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const monthlyRequests = (stats?.monthlyRequests || []).map((item) => ({
    month: item.month
      ? `${item.month}/${item.year}`
      : item._id?.month
        ? `${item._id.month}/${item._id.year}`
        : "Unknown",
    totalRequests: item.totalRequests || 0,
  }));

  const monthlyRevenue = (stats?.monthlyRevenue || []).map((item) => ({
    month: item.month
      ? `${item.month}/${item.year}`
      : item._id?.month
        ? `${item._id.month}/${item._id.year}`
        : "Unknown",
    revenue: item.revenue || item.totalRevenue || 0,
  }));

  const categoryDistribution = (stats?.categoryDistribution || []).map((item) => ({
    category: item.category || item._id || "Unknown",
    totalWeight: item.totalWeight || 0,
  }));

  const recycledVsNonRecycled = stats?.recycledVsNonRecycled || [];

  const requestStatusDistribution = (stats?.requestStatusDistribution || []).map((item) => ({
    status: item.status || "Unknown",
    count: item.count || 0,
  }));

  const recyclingCenterStats = stats?.recyclingCenterStats || [];

  return (
    <div className="min-h-screen w-full bg-gray-50 p-4 md:p-8">
      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 md:text-3xl">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Overview of your Smart Waste Collection Platform
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          const value = stats?.[card.key] ?? 0;

          return (
            <div
              key={card.key}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {card.title}
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-gray-800">
                    {card.prefix || ""}
                    {Number(value).toLocaleString()}
                    {card.suffix || ""}
                  </h2>
                </div>
                <div className={`rounded-xl p-3 ${card.color}`}>
                  <Icon size={25} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Monthly Requests */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-gray-800">
            Monthly Requests
          </h2>
          {monthlyRequests.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyRequests}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="totalRequests" name="Requests" fill="#16a34a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <EmptyChart />}
        </div>

        {/* Monthly Revenue */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-gray-800">
            Monthly Revenue
          </h2>
          {monthlyRevenue.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : <EmptyChart message="Revenue data will appear after payments" />}
        </div>

        {/* Category Distribution */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-gray-800">
            Category Distribution
          </h2>
          {categoryDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={categoryDistribution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="totalWeight" name="Actual Collected Weight (kg)" fill="#0891b2" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <EmptyChart />}
        </div>

        {/* Recycled vs Non-Recycled */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-gray-800">
            Recycled vs Non-Recycled Waste
          </h2>
          {recycledVsNonRecycled.some((item) => item.totalWeight > 0) ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={recycledVsNonRecycled} dataKey="totalWeight" nameKey="type" cx="50%" cy="50%" outerRadius={95} label>
                  {recycledVsNonRecycled.map((item, index) => (
                    <Cell key={item.type || index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : <EmptyChart message="Recycling data will appear after processing" />}
        </div>

        {/* Request Status Distribution */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm xl:col-span-2">
          <h2 className="mb-5 text-lg font-semibold text-gray-800">
            Request Status Distribution
          </h2>
          {requestStatusDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={requestStatusDistribution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="status" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" name="Requests" fill="#9333ea" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <EmptyChart />}
        </div>
      </div>

      {/* Recycling Center Performance */}
      <div className="mt-8 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-green-100 p-3 text-green-700">
            <MapPin size={25} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Recycling Center Performance
            </h2>
            <p className="text-sm text-gray-500">
              Waste processed by each recycling center
            </p>
          </div>
        </div>

        {recyclingCenterStats.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-162.5 text-left text-sm">
              <thead className="border-b bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Recycling Center</th>
                  <th className="px-4 py-3 font-semibold">Location</th>
                  <th className="px-4 py-3 font-semibold">Requests</th>
                  <th className="px-4 py-3 font-semibold">Recyclable (kg)</th>
                  <th className="px-4 py-3 font-semibold">Non-Recyclable (kg)</th>
                </tr>
              </thead>
              <tbody>
                {recyclingCenterStats.map((center) => (
                  <tr
                    key={String(center.centerId)}
                    className="border-b last:border-0 hover:bg-gray-50"
                  >
                    <td className="px-4 py-4 font-medium text-gray-800">
                      {center.centerName || "Unknown"}
                    </td>
                    <td className="px-4 py-4 text-gray-600">
                      {center.location || "N/A"}
                    </td>
                    <td className="px-4 py-4 text-gray-700">
                      {center.totalRequests || 0}
                    </td>
                    <td className="px-4 py-4 font-medium text-green-700">
                      {Number(center.totalRecyclableWeight || 0).toLocaleString()} kg
                    </td>
                    <td className="px-4 py-4 font-medium text-orange-700">
                      {Number(center.totalNonRecyclableWeight || 0).toLocaleString()} kg
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyChart message="Recycling center data will appear after recycling information is saved" />
        )}
      </div>
    </div>
  );
}
