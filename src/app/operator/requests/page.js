
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";
import {
  Search,
  RefreshCw,
  ClipboardList,
  MapPin,
  CalendarDays,
  Package,
  Loader2,
  Eye,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const statusStyles = {
  APPROVED: "bg-blue-100 text-blue-700",
  SCHEDULED: "bg-purple-100 text-purple-700",
  COLLECTED: "bg-amber-100 text-amber-700",
  AWAITING_PAYMENT: "bg-orange-100 text-orange-700",
  PAID: "bg-green-100 text-green-700",
  COMPLETED: "bg-emerald-100 text-emerald-700",
};

function formatDate(date) {
  if (!date) return "Not scheduled";

  return new Date(date).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function AssignedRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalRequests: 0,
  });

  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        page: "1",
        limit: "10",
        search,
        status,
        sortOrder,
      });

      const result = await apiRequest(
        `/operator/requests?${params.toString()}`
      );

      setRequests(result.data?.requests || []);
      setPagination(
        result.data?.pagination || {
          currentPage: 1,
          totalPages: 1,
          totalRequests: 0,
        }
      );
    } catch (err) {
      setError(err.message || "Failed to load assigned requests.");
    } finally {
      setLoading(false);
    }
  }, [search, status, sortOrder]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRequests();
    }, 300);

    return () => clearTimeout(timer);
  }, [fetchRequests]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Assigned Requests
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View and manage waste collection requests assigned to you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-xl bg-green-100 p-3 text-green-700">
                <ClipboardList size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Assigned Requests</p>
                <h2 className="text-2xl font-bold">
                  {pagination.totalRequests}
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <Package size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Showing Requests</p>
                <h2 className="text-2xl font-bold">{requests.length}</h2>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Request List</CardTitle>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="flex flex-col gap-3 lg:flex-row">
              <div className="relative flex-1">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <Input
                  placeholder="Search request number or customer name..."
                  className="pl-10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="ALL">All Status</option>
                <option value="APPROVED">Approved</option>
                <option value="SCHEDULED">Scheduled</option>
                <option value="COLLECTED">Collected</option>
                <option value="AWAITING_PAYMENT">Awaiting Payment</option>
                <option value="PAID">Paid</option>
                <option value="COMPLETED">Completed</option>
              </select>

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>

              <Button
                variant="outline"
                onClick={fetchRequests}
                disabled={loading}
              >
                <RefreshCw size={16} className="mr-2" />
                Refresh
              </Button>
            </div>

            {loading ? (
              <div className="flex justify-center py-16">
                <Loader2 className="animate-spin text-green-700" size={32} />
              </div>
            ) : error ? (
              <div className="py-12 text-center">
                <p className="mb-4 text-red-600">{error}</p>
                <Button onClick={fetchRequests}>Try Again</Button>
              </div>
            ) : requests.length === 0 ? (
              <div className="py-16 text-center">
                <ClipboardList
                  size={42}
                  className="mx-auto mb-3 text-gray-300"
                />
                <h3 className="font-semibold text-gray-700">
                  No Assigned Requests Found
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Requests assigned to you will appear here.
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  {requests.map((request) => (
                    <div
                      key={request._id}
                      className="rounded-xl border bg-white p-4 transition hover:shadow-sm md:p-5"
                    >
                      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                        <div>
                          <h3 className="font-bold text-gray-900">
                            {request.requestNumber}
                          </h3>
                          <p className="mt-1 text-sm text-gray-600">
                            Customer: {request.customer?.name || "N/A"}
                          </p>
                        </div>

                        <span
                          className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                            statusStyles[request.status] ||
                            "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {request.status?.replaceAll("_", " ")}
                        </span>
                      </div>

                      <div className="mt-4 grid gap-3 text-sm text-gray-600 sm:grid-cols-2 lg:grid-cols-3">
                        <p className="flex items-start gap-2">
                          <MapPin size={17} className="shrink-0 text-green-700" />
                          <span>
                            {request.pickupAddress || "Address not available"}
                            {request.city ? `, ${request.city}` : ""}
                          </span>
                        </p>

                        <p className="flex items-center gap-2">
                          <CalendarDays
                            size={17}
                            className="shrink-0 text-green-700"
                          />
                          {formatDate(request.preferredDate)}
                        </p>

                        <p className="flex items-center gap-2">
                          <Package
                            size={17}
                            className="shrink-0 text-green-700"
                          />
                          Estimated: {request.estimatedTotalWeight ?? "N/A"} kg
                        </p>
                      </div>

                      <div className="mt-4 border-t pt-4">
                        <p className="mb-3 text-sm text-gray-600">
                          Categories:{" "}
                          {request.categories
                            ?.map(
                              (category) =>
                                category.categoryName ||
                                category.name ||
                                "Waste"
                            )
                            .join(", ") || "N/A"}
                        </p>

                        <div className="flex justify-end">
                          <Link
  href={`/operator/requests/${request._id}`}
  className="inline-flex h-9 items-center justify-center rounded-md bg-green-700 px-4 text-sm font-medium text-white transition-colors hover:bg-green-800"
>
  <Eye size={16} className="mr-2" />
  View Details
</Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col items-center justify-between gap-3 border-t pt-4 sm:flex-row">
                  <p className="text-sm text-gray-500">
                    Total: {pagination.totalRequests} requests
                  </p>
                  <p className="text-sm text-gray-500">
                    Page {pagination.currentPage} of {pagination.totalPages}
                  </p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
