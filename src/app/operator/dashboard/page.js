
"use client";

import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import {
  ClipboardList,
  ClipboardCheck,
  CalendarCheck,
  Recycle,
  CheckCircle,
  Loader2,
  AlertCircle,
  RefreshCw,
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
  Legend,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const COLORS = ["#245C45", "#D4A853", "#5B9A78", "#8BB8A0", "#A8C9B7"];

const formatMonth = (year, month) => {
  if (!year || !month) return "Unknown";
  return new Date(year, month - 1).toLocaleString("en-US", {
    month: "short",
    year: "numeric",
  });
};

function EmptyChart({ message }) {
  return (
    <div className="flex h-70  items-center justify-center text-sm text-gray-400">
      {message}
    </div>
  );
}

export default function OperatorDashboardPage() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest("/operator/dashboard");

      if (!response.success) {
        throw new Error(response.message || "Failed to load dashboard!");
      }

      setDashboardData(response.data);
    } catch (err) {
      setError(err.message || "Something went wrong!");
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

  const statistics = dashboardData?.statistics || {};

  const cards = [
    {
      title: "Total Assigned",
      value: statistics.totalAssignedRequests || 0,
      icon: ClipboardList,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "New Assigned",
      value: statistics.newAssignedRequests || 0,
      icon: ClipboardCheck,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "Scheduled",
      value: statistics.scheduledRequests || 0,
      icon: CalendarCheck,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Collected",
      value: statistics.collectedRequests || 0,
      icon: Recycle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Completed",
      value: statistics.completedRequests || 0,
      icon: CheckCircle,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  const monthlyCollection = (dashboardData?.monthlyCollection || []).map(
    (item) => ({
      month: formatMonth(item._id?.year, item._id?.month),
      totalWeight: item.totalWeight || 0,
    })
  );

  const categoryDistribution = dashboardData?.categoryDistribution || [];

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#245C45]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-6">
        <AlertCircle className="h-10 w-10 text-red-500" />
        <p className="text-center text-red-600">{error}</p>
        <button
          onClick={fetchDashboard}
          className="flex items-center gap-2 rounded-lg bg-[#245C45] px-5 py-2 text-white hover:bg-[#173F31]"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gray-50 p-4 md:p-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#173F31] md:text-3xl">
            Operator Dashboard
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Overview of your assigned waste collection activities.
          </p>
        </div>

        <button
          onClick={fetchDashboard}
          className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Card key={card.title} className="border-none shadow-sm">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {card.title}
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-gray-800">
                    {card.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${card.bg}`}>
                  <Icon className={`h-6 w-6 ${card.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-[#173F31]">
              Monthly Collection Statistics
            </CardTitle>
            <CardDescription>
              Waste collected by month (kg)
            </CardDescription>
          </CardHeader>

          <CardContent>
            {monthlyCollection.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={monthlyCollection}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="totalWeight"
                    name="Collected Weight (kg)"
                    fill="#245C45"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyChart message="No collection data available yet." />
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-[#173F31]">
              Category Distribution
            </CardTitle>
            <CardDescription>
              Waste collected by category (kg)
            </CardDescription>
          </CardHeader>

          <CardContent>
            {categoryDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={categoryDistribution}
                    dataKey="totalWeight"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    outerRadius={95}
                    label
                  >
                    {categoryDistribution.map((item, index) => (
                      <Cell
                        key={`${item.category}-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <EmptyChart message="No category data available yet." />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
