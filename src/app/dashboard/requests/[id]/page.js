
"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

function RequestDetailsContent() {
  const params = useParams();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const result = await apiRequest(
          `/customer/requests/${params.id}`
        );

        setRequest(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchRequest();
    }
  }, [params.id]);

  const handlePayment = async () => {
    try {
      setPaymentLoading(true);
      setPaymentError("");

      const result = await apiRequest(
        `/customer/payments/${params.id}/checkout`,
        {
          method: "POST",
        }
      );

      if (!result.data?.url) {
        throw new Error("Stripe Checkout URL not found!");
      }

      window.location.href = result.data.url;
    } catch (err) {
      setPaymentError(err.message);
      setPaymentLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">Loading request details...</p>
      </div>
    );
  }

  if (error || !request) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-red-600">
          {error || "Request not found!"}
        </p>

        <Link
          href="/dashboard/requests"
          className="rounded-lg bg-green-700 px-5 py-2 text-white"
        >
          Back to My Requests
        </Link>
      </div>
    );
  }

  const hasRecyclingInfo =
    request.recyclingStatus ||
    request.recyclingNotes ||
    request.categories?.some(
      (category) =>
        category.recyclableWeight !== undefined ||
        category.nonRecyclableWeight !== undefined ||
        category.recyclingStatus !== undefined
    );

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/dashboard/requests"
          className="mb-6 inline-block text-green-700 hover:underline"
        >
          ← Back to My Requests
        </Link>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-green-800">
                Request Details
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                {request.requestNumber}
              </p>
            </div>

            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              {request.status}
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">Customer Name</p>
              <p className="font-medium">{request.customer?.name}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium">
                {request.customer?.phone || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Pickup Address</p>
              <p className="font-medium">{request.pickupAddress}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">City</p>
              <p className="font-medium">{request.city}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Area</p>
              <p className="font-medium">{request.area?.name}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Preferred Date</p>
              <p className="font-medium">
                {new Date(request.preferredDate).toLocaleDateString()}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Preferred Time</p>
              <p className="font-medium">{request.preferredTimeSlot}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Payment Status</p>
              <p className="font-medium">{request.paymentStatus}</p>
            </div>
          </div>

          <div className="my-7 border-t" />

          <h2 className="mb-4 text-lg font-semibold text-green-800">
            Selected Waste Categories
          </h2>

          <div className="space-y-3">
            {request.categories?.map((category, index) => (
              <div
                key={index}
                className="flex flex-wrap justify-between gap-3 rounded-lg bg-gray-50 p-4"
              >
                <div>
                  <p className="font-medium">
                    {category.categoryName}
                  </p>

                  <p className="text-sm text-gray-500">
                    Estimated Weight: {category.estimatedWeight} kg
                  </p>

                  {category.actualWeight !== undefined && (
                    <p className="text-sm text-green-700">
                      Actual Weight: {category.actualWeight} kg
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <p className="font-medium">
                    ৳{category.pricePerKg} / kg
                  </p>

                  <p className="text-sm text-gray-500">
                    ৳{category.estimatedFee}
                  </p>

                  {category.finalFee !== undefined && (
                    <p className="text-sm font-medium text-green-700">
                      Final Fee: ৳{category.finalFee}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Recycling Information */}
          {hasRecyclingInfo && (
            <>
              <div className="my-7 border-t" />

              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold text-green-800">
                    Recycling Information
                  </h2>

                  {request.recyclingStatus && (
                    <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                      {request.recyclingStatus}
                    </span>
                  )}
                </div>

                <div className="space-y-4">
                  {request.categories?.map((category, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-green-100 bg-green-50/50 p-4"
                    >
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-semibold text-gray-800">
                          {category.categoryName}
                        </h3>

                        {category.recyclingStatus && (
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              category.recyclingStatus === "PROCESSED"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {category.recyclingStatus}
                          </span>
                        )}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <p className="text-sm text-gray-500">
                            Actual Weight
                          </p>
                          <p className="font-semibold text-gray-800">
                            {category.actualWeight ?? 0} kg
                          </p>
                        </div>

                        <div>
                          <p className="text-sm text-gray-500">
                            Recyclable Weight
                          </p>
                          <p className="font-semibold text-green-700">
                            {category.recyclableWeight ?? 0} kg
                          </p>
                        </div>

                        <div>
                          <p className="text-sm text-gray-500">
                            Non-Recyclable Weight
                          </p>
                          <p className="font-semibold text-orange-600">
                            {category.nonRecyclableWeight ?? 0} kg
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {request.recyclingNotes && (
                  <div className="mt-4 rounded-lg bg-gray-50 p-4">
                    <p className="text-sm font-medium text-gray-500">
                      Recycling Notes
                    </p>

                    <p className="mt-1 text-gray-800">
                      {request.recyclingNotes}
                    </p>
                  </div>
                )}
              </div>
            </>
          )}

          <div className="my-7 border-t" />

          <div className="flex justify-between text-lg font-bold">
            <span>Estimated Total Fee</span>

            <span className="text-green-700">
              ৳{request.estimatedTotalFee}
            </span>
          </div>

          {request.finalFee !== undefined && (
            <div className="mt-4 flex justify-between text-xl font-bold">
              <span>Final Total Fee</span>

              <span className="text-green-700">
                ৳{request.finalFee}
              </span>
            </div>
          )}

          {request.status === "AWAITING_PAYMENT" &&
            request.paymentStatus !== "PAID" && (
              <div className="mt-7 border-t pt-6">
                {paymentError && (
                  <p className="mb-3 text-sm text-red-600">
                    {paymentError}
                  </p>
                )}

                <button
                  onClick={handlePayment}
                  disabled={paymentLoading}
                  className="w-full rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {paymentLoading
                    ? "Redirecting to Payment..."
                    : "Pay Now"}
                </button>
              </div>
            )}

          {request.paymentStatus === "PAID" && (
            <p className="mt-7 rounded-lg bg-green-50 p-4 text-center font-semibold text-green-700">
              Payment Completed Successfully!
            </p>
          )}

          {request.description && (
            <div className="mt-6">
              <p className="text-sm text-gray-500">Description</p>
              <p className="mt-1">{request.description}</p>
            </div>
          )}

          {request.instructions && (
            <div className="mt-4">
              <p className="text-sm text-gray-500">
                Pickup Instructions
              </p>
              <p className="mt-1">{request.instructions}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function RequestDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          Loading request details...
        </div>
      }
    >
      <RequestDetailsContent />
    </Suspense>
  );
}
