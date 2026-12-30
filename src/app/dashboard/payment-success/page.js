
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";
import { CheckCircle, Clock, Loader2, XCircle } from "lucide-react";

export default function PaymentSuccessPage() {
  const [loading, setLoading] = useState(true);
  const [payment, setPayment] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const sessionId = new URLSearchParams(
          window.location.search
        ).get("session_id");

        if (!sessionId) {
          throw new Error("Payment session not found!");
        }

        const result = await apiRequest(
          `/customer/payments/verify/${encodeURIComponent(sessionId)}`
        );

        setPayment(result.data);
      } catch (err) {
        setError(err.message || "Unable to verify payment!");
      } finally {
        setLoading(false);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#F7FAF7] p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-lg">

        {loading ? (
          <>
            <Loader2 className="mx-auto size-16 animate-spin text-green-700" />
            <h1 className="mt-5 text-2xl font-bold text-[#173F31]">
              Verifying Payment
            </h1>
            <p className="mt-2 text-gray-500">
              Please wait while we verify your payment.
            </p>
          </>
        ) : error ? (
          <>
            <XCircle className="mx-auto size-16 text-red-500" />
            <h1 className="mt-5 text-2xl font-bold text-red-600">
              Verification Failed
            </h1>
            <p className="mt-2 text-gray-600">{error}</p>
          </>
        ) : payment?.status === "PAID" ? (
          <>
            <CheckCircle className="mx-auto size-16 text-green-600" />

            <h1 className="mt-5 text-3xl font-bold text-[#173F31]">
              Payment Successful!
            </h1>

            <p className="mt-2 text-gray-500">
              Your waste collection payment has been completed successfully.
            </p>

            <div className="mt-7 space-y-4 rounded-xl bg-green-50 p-5 text-left">
              <div className="flex justify-between gap-3">
                <span className="text-gray-600">Request Number</span>
                <span className="font-semibold text-[#173F31]">
                  {payment.requestNumber}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-600">Amount Paid</span>
                <span className="font-bold text-[#173F31]">
                  ৳{Number(payment.amount || 0).toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-600">Payment Status</span>
                <span className="font-semibold text-green-700">
                  PAID
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-600">Payment Date</span>
                <span className="font-medium text-gray-700">
                  {payment.paidAt
                    ? new Date(payment.paidAt).toLocaleDateString("en-BD")
                    : "Not available"}
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <Clock className="mx-auto size-16 text-yellow-500" />

            <h1 className="mt-5 text-2xl font-bold text-[#173F31]">
              Payment Pending
            </h1>

            <p className="mt-2 text-gray-600">
              Your payment is not confirmed yet. Please check your Payment History later.
            </p>
          </>
        )}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className="rounded-lg bg-[#245C45] px-6 py-3 font-semibold text-white transition hover:bg-[#173F31]"
          >
            Back to Dashboard
          </Link>

          <Link
            href="/dashboard/payments"
            className="rounded-lg border border-green-700 px-6 py-3 font-semibold text-green-800 transition hover:bg-green-50"
          >
            Payment History
          </Link>
        </div>

      </div>
    </main>
  );
}
