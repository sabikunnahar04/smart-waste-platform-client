
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import {
  CreditCard,
  Receipt,
  CalendarDays,
  Hash,
  Loader2,
  RefreshCw,
} from "lucide-react";

export default function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPayments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest("/customer/payments");

      setPayments(
        Array.isArray(response.data)
          ? response.data
          : Array.isArray(response)
            ? response
            : []
      );
    } catch (error) {
      setError(error.message || "Failed to load payments!");
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  const timer = setTimeout(() => {
    fetchPayments();
  }, 0);

  return () => clearTimeout(timer);
}, []);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "PAID":
        return "bg-green-100 text-green-700";
      case "PENDING":
        return "bg-yellow-100 text-yellow-700";
      case "FAILED":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <main className="min-h-screen bg-[#F7FAF7] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#173F31] sm:text-3xl">
              Payment History
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              View all your waste collection payments.
            </p>
          </div>

          <button
            onClick={fetchPayments}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-green-200 bg-white px-4 py-2.5 text-sm font-semibold text-green-800 transition hover:bg-green-50 disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center rounded-xl bg-white py-20 shadow-sm">
            <Loader2 className="h-8 w-8 animate-spin text-green-700" />
          </div>
        ) : error ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-red-600">{error}</p>
            <button
              onClick={fetchPayments}
              className="mt-4 rounded-lg bg-green-800 px-5 py-2 text-white"
            >
              Try Again
            </button>
          </div>
        ) : payments.length === 0 ? (
          <div className="rounded-xl bg-white px-5 py-16 text-center shadow-sm">
            <CreditCard className="mx-auto h-12 w-12 text-green-700" />
            <h2 className="mt-4 text-xl font-bold text-[#173F31]">
              No Payments Yet
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Your payment history will appear here after you make a payment.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-5 py-4">
              <h2 className="font-bold text-[#173F31]">
                Your Transactions ({payments.length})
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-187.5 text-left text-sm">
                <thead className="bg-green-50 text-gray-700">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Request Number</th>
                    <th className="px-5 py-4 font-semibold">Transaction ID</th>
                    <th className="px-5 py-4 font-semibold">Amount</th>
                    <th className="px-5 py-4 font-semibold">Method</th>
                    <th className="px-5 py-4 font-semibold">Date</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {payments.map((payment) => (
                    <tr key={payment._id} className="hover:bg-green-50/50">
                      <td className="px-5 py-4 font-semibold text-[#173F31]">
                        {payment.requestNumber || "N/A"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        <div className="flex items-center gap-2">
                          <Hash size={14} />
                          {payment.stripeSessionId
                            ? `${payment.stripeSessionId.slice(0, 18)}...`
                            : "N/A"}
                        </div>
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-800">
                        ৳{Number(payment.finalFeeBDT || 0).toFixed(2)}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        <span className="inline-flex items-center gap-2">
                          <CreditCard size={15} />
                          Stripe
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays size={15} />
                          {formatDate(payment.paidAt || payment.createdAt)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(payment.status)}`}
                        >
                          {payment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
