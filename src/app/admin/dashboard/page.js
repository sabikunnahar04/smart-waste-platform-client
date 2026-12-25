"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

const summaryCards = [
  { title: "Total Customers", key: "totalCustomers" },
  { title: "Total Operators", key: "totalOperators" },
  { title: "Total Categories", key: "totalCategories" },
];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboardStats = async () => {
      try {
        const result = await apiRequest("/admin/dashboard");
        setStats(result.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardStats();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>

        <p className="mb-8 text-gray-600">
          Overview of Smart Waste Collection and Recycling Platform.
        </p>

        {loading && <p>Loading statistics...</p>}

        {error && <p className="text-red-600">{error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {summaryCards.map((card) => (
              <div
                key={card.key}
                className="rounded-lg bg-white p-6 shadow"
              >
                <h2 className="mb-3 text-sm font-medium text-gray-500">
                  {card.title}
                </h2>

                <p className="text-3xl font-bold text-green-800">
                  {stats[card.key] ?? 0}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}