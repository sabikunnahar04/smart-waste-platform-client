
"use client";


import Link from "next/link";
import { apiRequest } from "@/lib/api";
import { useCallback, useEffect, useState } from "react";

import {
  ClipboardList,
  Clock,
  CalendarCheck,
  CheckCircle,
  Weight,
  Wallet,
  ArrowRight,
  Loader2,
  RefreshCw,
} from "lucide-react";

const statisticsCards = [
  {
    title: "Total Requests",
    key: "totalRequests",
    icon: ClipboardList,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Pending Requests",
    key: "pendingRequests",
    icon: Clock,
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    title: "Scheduled Requests",
    key: "scheduledRequests",
    icon: CalendarCheck,
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "Completed Requests",
    key: "completedRequests",
    icon: CheckCircle,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Waste Collected",
    key: "totalWasteCollected",
    icon: Weight,
    color: "bg-orange-100 text-orange-700",
    suffix: " kg",
  },
  {
    title: "Amount Paid",
    key: "totalAmountPaid",
    icon: Wallet,
    color: "bg-emerald-100 text-emerald-700",
    prefix: "৳",
  },
];

const statusColors = {
  REQUESTED: "bg-yellow-100 text-yellow-800",
  APPROVED: "bg-blue-100 text-blue-800",
  REJECTED: "bg-red-100 text-red-800",
  SCHEDULED: "bg-purple-100 text-purple-800",
  COLLECTED: "bg-orange-100 text-orange-800",
  AWAITING_PAYMENT: "bg-amber-100 text-amber-800",
  PAID: "bg-green-100 text-green-800",
  COMPLETED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-gray-100 text-gray-700",
};

const formatStatus = (status) => {
  return status?.replaceAll("_", " ") || "N/A";
};

export default function CustomerDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
  try {
    setLoading(true);
    setError("");

    const response = await apiRequest("/customer/dashboard");
    setDashboardData(response.data);
  } catch (err) {
    setError(err.message || "Failed to load dashboard!");
  } finally {
    setLoading(false);
  }
}, []);

useEffect(() => {
  const timer = setTimeout(() => {
    fetchDashboard();
  }, 0);

  return () => clearTimeout(timer);
}, [fetchDashboard]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-green-700" />
          <p className="mt-3 text-sm text-gray-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4">
        <p className="mb-4 text-center text-red-600">{error}</p>
        <button
          onClick={fetchDashboard}
          className="flex items-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-white hover:bg-green-800"
        >
          <RefreshCw size={17} />
          Try Again
        </button>
      </div>
    );
  }

  const statistics = dashboardData?.statistics || {};
  const recentRequests = dashboardData?.recentRequests || [];
  const statusOverview = dashboardData?.statusOverview || [];

  return (
    <div className="min-h-screen w-full bg-gray-50 p-4 md:p-8">
      {/* Page Heading */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 md:text-3xl">
            Customer Dashboard
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Welcome! Track your waste collection activities here.
          </p>
        </div>

        <Link
          href="/dashboard/request-pickup"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
        >
          Request Pickup
          <ArrowRight size={18} />
        </Link>
      </div>

      {/* Statistics Cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {statisticsCards.map((card) => {
          const Icon = card.icon;
          const value = Number(statistics[card.key] || 0);

          return (
            <div
              key={card.key}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {card.title}
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-gray-800">
                    {card.prefix || ""}
                    {value.toLocaleString("en-BD", {
                      maximumFractionDigits: 2,
                    })}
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

      {/* Recent Requests */}
      <div className="mb-8 rounded-xl border border-gray-100 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Recent Requests
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Your latest waste pickup requests
            </p>
          </div>

          <Link
            href="/dashboard/requests"
            className="whitespace-nowrap text-sm font-semibold text-green-700 hover:text-green-900"
          >
            View All
          </Link>
        </div>

        {recentRequests.length === 0 ? (
          <div className="py-10 text-center">
            <ClipboardList className="mx-auto h-10 w-10 text-gray-300" />
            <p className="mt-3 text-gray-500">No requests found yet.</p>
            <Link
              href="/dashboard/request-pickup"
              className="mt-3 inline-block text-sm font-semibold text-green-700 hover:underline"
            >
              Create your first request
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-b bg-gray-50 text-xs uppercase text-gray-500">
                  <th className="px-4 py-3">Request Number</th>
                  <th className="px-4 py-3">Categories</th>
                  <th className="px-4 py-3">Request Date</th>
                  <th className="px-4 py-3">Estimated Fee</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {recentRequests.map((request) => (
                  <tr
                    key={request._id}
                    className="border-b last:border-0 hover:bg-gray-50"
                  >
                    <td className="px-4 py-4 text-sm font-semibold text-gray-800">
                      {request.requestNumber}
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-600">
                      {(request.categories || [])
                        .map((category) => category.categoryName)
                        .join(", ") || "N/A"}
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-600">
                      {request.createdAt
                        ? new Date(request.createdAt).toLocaleDateString(
                            "en-GB"
                          )
                        : "N/A"}
                    </td>

                    <td className="px-4 py-4 text-sm font-medium text-gray-800">
                      ৳
                      {Number(request.estimatedTotalFee || 0).toFixed(2)}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                          statusColors[request.status] ||
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {formatStatus(request.status)}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <Link
                        href={`/dashboard/requests/${request._id}`}
                        className="text-sm font-semibold text-green-700 hover:underline"
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Request Status Overview */}
      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm md:p-6">
        <h2 className="text-lg font-bold text-gray-800">
          Request Status Overview
        </h2>
        <p className="mb-5 mt-1 text-sm text-gray-500">
          Overview of your request statuses
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {statusOverview.map((item) => (
            <div
              key={item.status}
              className="flex items-center justify-between rounded-lg border border-gray-100 p-4"
            >
              <span className="text-sm font-medium text-gray-600">
                {formatStatus(item.status)}
              </span>

              <span className="text-lg font-bold text-gray-800">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
