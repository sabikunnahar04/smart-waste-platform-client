"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";
import { Loader2, ClipboardList } from "lucide-react";

export default function MyRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const result = await apiRequest("/customer/requests");

        setRequests(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-2">
        <Loader2 className="size-5 animate-spin" />
        Loading requests...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-muted/40 p-4 md:p-8">
      <div className="mx-auto max-w-6xl space-y-6">

        <div className="flex items-center gap-3">
          <ClipboardList className="size-7 text-primary" />

          <div>
            <h1 className="text-3xl font-bold">
              My Requests
            </h1>

            <p className="mt-1 text-muted-foreground">
              View all your waste pickup requests.
            </p>
          </div>
        </div>

        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {!error && requests.length === 0 && (
          <div className="rounded-xl border bg-card p-10 text-center">
            <ClipboardList className="mx-auto mb-3 size-10 text-muted-foreground" />

            <h2 className="text-lg font-semibold">
              No Requests Found
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              You have not created any waste pickup requests yet.
            </p>

            <Link
              href="/dashboard/request-pickup"
              className="mt-5 inline-block rounded-md bg-primary px-5 py-2 text-primary-foreground hover:opacity-90"
            >
              Request Pickup
            </Link>
          </div>
        )}

        {requests.length > 0 && (
          <div className="space-y-4">
            {requests.map((request) => (
              <div
                key={request._id}
                className="rounded-xl border bg-card p-5 shadow-sm"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                  <div className="space-y-2">
                    <h2 className="font-semibold">
                      {request.requestNumber}
                    </h2>

                    <p className="text-sm text-muted-foreground">
                      {request.categories
                        .map((category) => category.categoryName)
                        .join(", ")}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      Pickup Date:{" "}
                      {new Date(
                        request.preferredDate
                      ).toLocaleDateString()}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      Estimated Fee:{" "}
                      {request.estimatedTotalFee}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
  <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800">
    {request.status}
  </span>

  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
    {request.paymentStatus}
  </span>

  <Link
    href={`/dashboard/requests/${request._id}`}
    className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:opacity-90"
  >
    View Details
  </Link>
</div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}