
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";
import { Search, RefreshCw, Eye } from "lucide-react";

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [paymentStatus, setPaymentStatus] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  // Fetch all requests
  const fetchRequests = useCallback(async () => {
    try {
      setError("");
      const result = await apiRequest("/admin/requests");
      setRequests(result.data || []);
    } catch (err) {
      setError(err.message || "Failed to load requests!");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRequests();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchRequests]);

  // Filter requests
  const filteredRequests = requests.filter((request) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      (request.requestNumber || "").toLowerCase().includes(searchValue) ||
      (request.customer?.name || "").toLowerCase().includes(searchValue);

    const matchesStatus =
      status === "ALL" || request.status === status;

    const matchesPaymentStatus =
      paymentStatus === "ALL" ||
      request.paymentStatus === paymentStatus;

    return matchesSearch && matchesStatus && matchesPaymentStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const paginatedRequests = filteredRequests.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const startItem =
    filteredRequests.length === 0 ? 0 : startIndex + 1;

  const endItem = Math.min(
    startIndex + itemsPerPage,
    filteredRequests.length
  );

  // Request status color
  const getStatusColor = (status) => {
    switch (status) {
      case "REQUESTED":
        return "bg-yellow-100 text-yellow-700";
      case "APPROVED":
        return "bg-blue-100 text-blue-700";
      case "REJECTED":
        return "bg-red-100 text-red-700";
      case "SCHEDULED":
        return "bg-purple-100 text-purple-700";
      case "COLLECTED":
        return "bg-indigo-100 text-indigo-700";
      case "AWAITING_PAYMENT":
        return "bg-orange-100 text-orange-700";
      case "PAID":
        return "bg-green-100 text-green-700";
      case "COMPLETED":
        return "bg-emerald-100 text-emerald-700";
      case "CANCELLED":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Refresh requests
  const handleRefresh = () => {
    setLoading(true);
    setError("");
    setCurrentPage(1);
    fetchRequests();
  };

  // Reset page when search or filters change
  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    setCurrentPage(1);
  };

  const handlePaymentStatusChange = (value) => {
    setPaymentStatus(value);
    setCurrentPage(1);
  };

  return (
    <main className="min-h-screen bg-muted/40 p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Page Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Manage Requests
            </h1>

            <p className="mt-2 text-muted-foreground">
              View and manage all customer pickup requests.
            </p>
          </div>

          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg border bg-background px-4 py-2 text-sm font-medium hover:bg-muted disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Search and Filters */}
        <div className="grid grid-cols-1 gap-4 rounded-xl border bg-card p-4 md:grid-cols-3">

          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-3 text-muted-foreground"
            />

            <input
              type="text"
              placeholder="Search request number or customer..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full rounded-lg border bg-background py-2.5 pl-10 pr-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <select
            value={status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="ALL">All Request Status</option>
            <option value="REQUESTED">REQUESTED</option>
            <option value="APPROVED">APPROVED</option>
            <option value="REJECTED">REJECTED</option>
            <option value="SCHEDULED">SCHEDULED</option>
            <option value="COLLECTED">COLLECTED</option>
            <option value="AWAITING_PAYMENT">AWAITING_PAYMENT</option>
            <option value="PAID">PAID</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>

          <select
            value={paymentStatus}
            onChange={(e) => handlePaymentStatusChange(e.target.value)}
            className="rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="ALL">All Payment Status</option>
            <option value="UNPAID">UNPAID</option>
            <option value="PENDING">PENDING</option>
            <option value="PAID">PAID</option>
            <option value="FAILED">FAILED</option>
          </select>

        </div>

        {/* All Requests Table */}
        <div className="rounded-xl border bg-card">

          <div className="flex items-center justify-between border-b p-4">
            <h2 className="font-semibold">
              Customer Requests
            </h2>

            <span className="text-sm text-muted-foreground">
              {filteredRequests.length} Requests
            </span>
          </div>

          {loading ? (
            <div className="p-10 text-center text-muted-foreground">
              Loading requests...
            </div>
          ) : error ? (
            <div className="p-10 text-center">
              <button
                onClick={handleRefresh}
                className="rounded-lg bg-primary px-4 py-2 text-primary-foreground"
              >
                Try Again
              </button>
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="p-10 text-center text-muted-foreground">
              No matching requests found!
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">

                  <thead className="bg-muted/50 text-muted-foreground">
                    <tr>
                      <th className="whitespace-nowrap px-4 py-3">
                        Request Number
                      </th>
                      <th className="whitespace-nowrap px-4 py-3">
                        Customer
                      </th>
                      <th className="whitespace-nowrap px-4 py-3">
                        Categories
                      </th>
                      <th className="whitespace-nowrap px-4 py-3">
                        Estimated Fee
                      </th>
                      <th className="whitespace-nowrap px-4 py-3">
                        Request Status
                      </th>
                      <th className="whitespace-nowrap px-4 py-3">
                        Payment
                      </th>
                      <th className="whitespace-nowrap px-4 py-3">
                        Date
                      </th>
                      <th className="whitespace-nowrap px-4 py-3">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y">
                    {paginatedRequests.map((request) => (
                      <tr key={request._id} className="hover:bg-muted/30">

                        <td className="whitespace-nowrap px-4 py-4 font-medium text-primary">
                          {request.requestNumber}
                        </td>

                        <td className="whitespace-nowrap px-4 py-4">
                          <p className="font-medium">
                            {request.customer?.name || "N/A"}
                          </p>

                          <p className="text-xs text-muted-foreground">
                            {request.customer?.email || ""}
                          </p>
                        </td>

                        <td className="px-4 py-4">
                          {request.categories?.map((category, index) => (
                            <span
                              key={index}
                              className="block whitespace-nowrap"
                            >
                              {category.categoryName}
                            </span>
                          ))}
                        </td>

                        <td className="whitespace-nowrap px-4 py-4">
                          ৳{request.estimatedTotalFee ?? 0}
                        </td>

                        <td className="whitespace-nowrap px-4 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(request.status)}`}
                          >
                            {request.status}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-4 py-4">
                          {request.paymentStatus}
                        </td>

                        <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
                          {request.createdAt
                            ? new Date(request.createdAt).toLocaleDateString()
                            : "N/A"}
                        </td>

                        <td className="whitespace-nowrap px-4 py-4">
                          <Link
                            href={`/admin/requests/${request._id}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-green-200 px-3 py-2 text-xs font-medium text-green-700 hover:bg-green-50"
                          >
                            <Eye size={15} />
                            Details
                          </Link>
                        </td>

                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-col items-center justify-between gap-3 border-t p-4 sm:flex-row">

                <p className="text-sm text-muted-foreground">
                  Showing {startItem}–{endItem} of {filteredRequests.length} requests
                </p>

                <div className="flex items-center gap-2">

                  <button
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                    disabled={currentPage === 1}
                    className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <span className="text-sm font-medium">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                    disabled={currentPage === totalPages}
                    className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>

                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </main>
  );
}
