
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";
import {
  Loader2,
  ClipboardList,
  XCircle,
  Search,
} from "lucide-react";

export default function MyRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelingId, setCancelingId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("newest");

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

  const handleCancelRequest = async (requestId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this request?"
    );

    if (!confirmed) return;

    try {
      setCancelingId(requestId);
      setError("");

      await apiRequest(
        `/customer/requests/${requestId}/cancel`,
        { method: "PATCH" }
      );

      setRequests((previousRequests) =>
        previousRequests.map((request) =>
          request._id === requestId
            ? { ...request, status: "CANCELLED" }
            : request
        )
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setCancelingId(null);
    }
  };

  const filteredRequests = requests
    .filter((request) =>
      request.requestNumber
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
    .filter((request) =>
      statusFilter === "ALL"
        ? true
        : request.status === statusFilter
    )
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      return sortOrder === "newest"
        ? dateB - dateA
        : dateA - dateB;
    });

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
            <h1 className="text-3xl font-bold">My Requests</h1>
            <p className="mt-1 text-muted-foreground">
              View and manage your waste pickup requests.
            </p>
          </div>
        </div>

        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <div className="grid gap-3 rounded-xl border bg-card p-4 md:grid-cols-3">

          <div className="relative">
            <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />

            <input
              type="text"
              placeholder="Search request number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-md border bg-background px-3 py-2 text-sm"
          >
            <option value="ALL">All Statuses</option>
            <option value="REQUESTED">Requested</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
            <option value="SCHEDULED">Scheduled</option>
            <option value="COLLECTED">Collected</option>
            <option value="AWAITING_PAYMENT">Awaiting Payment</option>
            <option value="PAID">Paid</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="rounded-md border bg-background px-3 py-2 text-sm"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>

        </div>

        {requests.length === 0 && (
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

        {requests.length > 0 && filteredRequests.length === 0 && (
          <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
            No matching requests found.
          </div>
        )}

        {filteredRequests.length > 0 && (
          <div className="space-y-4">
            {filteredRequests.map((request) => {
              const canCancel = [
                "REQUESTED",
                "APPROVED",
                "SCHEDULED",
              ].includes(request.status);

              return (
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
                        Request Date:{" "}
                        {new Date(request.createdAt).toLocaleDateString()}
                      </p>

                      <p className="text-sm text-muted-foreground">
                        Pickup Date:{" "}
                        {new Date(request.preferredDate).toLocaleDateString()}
                      </p>

                      <p className="text-sm text-muted-foreground">
                        Estimated Fee: {request.estimatedTotalFee}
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

                      {canCancel && (
                        <button
                          onClick={() => handleCancelRequest(request._id)}
                          disabled={cancelingId === request._id}
                          className="flex items-center gap-2 rounded-md border border-destructive px-4 py-2 text-sm text-destructive hover:bg-destructive/10 disabled:opacity-50"
                        >
                          {cancelingId === request._id ? (
                            <Loader2 className="size-4 animate-spin" />
                          ) : (
                            <XCircle className="size-4" />
                          )}

                          {cancelingId === request._id
                            ? "Cancelling..."
                            : "Cancel Request"}
                        </button>
                      )}

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </main>
  );
}
