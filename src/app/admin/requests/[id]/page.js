"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { apiRequest } from "@/lib/api";
import {
  ArrowLeft,
  Loader2,
  User,
  MapPin,
  Package,
  CreditCard,
  ClipboardList,
  CheckCircle,
  XCircle,
  Recycle,
} from "lucide-react";

function AdminRequestDetailsContent() {
  const { id } = useParams();

  const [request, setRequest] = useState(null);
  const [operators, setOperators] = useState([]);
  const [selectedOperator, setSelectedOperator] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchRequest = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await apiRequest(`/admin/requests/${id}`);
      setRequest(result.data);
    } catch (err) {
      setError(err.message || "Failed to load request details!");
    } finally {
      setLoading(false);
    }
  }, [id]);

  const fetchOperators = useCallback(async () => {
    try {
      const result = await apiRequest("/admin/operators");

      const activeOperators = (result.data || []).filter(
        (operator) =>
          operator.role === "Operator" && operator.isActive === true
      );

      setOperators(activeOperators);

      if (activeOperators.length > 0) {
        setSelectedOperator((current) =>
          current || activeOperators[0]._id
        );
      }
    } catch (err) {
      setActionError(
        err.message || "Failed to load active operators!"
      );
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRequest();
      fetchOperators();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchRequest, fetchOperators]);

  const handleApprove = async () => {
    if (!selectedOperator) {
      setActionError("Please select an active operator!");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to approve this request and assign the selected operator?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setActionError("");
      setSuccess("");

      const result = await apiRequest(
        `/admin/requests/${id}/approve`,
        {
          method: "POST",
          body: JSON.stringify({
            operatorId: selectedOperator,
          }),
        }
      );

      setRequest(result.data);
      setSuccess(
        "Request approved and operator assigned successfully!"
      );
    } catch (err) {
      setActionError(
        err.message || "Failed to approve request!"
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      setActionError("Please provide a rejection reason!");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to reject this request?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setActionError("");
      setSuccess("");

      const result = await apiRequest(
        `/admin/requests/${id}/reject`,
        {
          method: "POST",
          body: JSON.stringify({
            reason: rejectionReason,
          }),
        }
      );

      setRequest(result.data);
      setSuccess("Request rejected successfully!");
      setRejectionReason("");
    } catch (err) {
      setActionError(
        err.message || "Failed to reject request!"
      );
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-green-700" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="text-red-600">{error}</p>

        <button
          onClick={fetchRequest}
          className="mt-4 rounded-lg bg-green-700 px-5 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!request) {
    return <p className="p-6 text-center">Request not found!</p>;
  }

  const customer = request.customer || {};
  const categories = request.categories || [];

  const totalEstimatedWeight = categories.reduce(
    (total, category) =>
      total + Number(category.estimatedWeight || 0),
    0
  );

  const hasRecyclingInfo =
    request.recyclingStatus ||
    request.recyclingNotes ||
    categories.some(
      (category) =>
        category.recyclableWeight !== undefined ||
        category.nonRecyclableWeight !== undefined ||
        category.recyclingStatus !== undefined
    );

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-6 p-4 md:p-6">

      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/requests"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-700"
          >
            <ArrowLeft size={16} />
            Back to Requests
          </Link>

          <h1 className="text-2xl font-bold text-gray-800">
            Request Details
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Request Number: {request.requestNumber || "N/A"}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
            {request.status || "N/A"}
          </span>

          <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-medium text-yellow-700">
            {request.paymentStatus || "N/A"}
          </span>
        </div>
      </div>

      {/* Customer Information */}
      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
          <User size={20} className="text-green-700" />
          Customer Information
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Customer Name</p>
            <p className="font-medium">{customer.name || "N/A"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-medium">{customer.email || "N/A"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Phone</p>
            <p className="font-medium">{customer.phone || "N/A"}</p>
          </div>
        </div>
      </div>

      {/* Pickup Information */}
      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
          <MapPin size={20} className="text-green-700" />
          Pickup Information
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Address</p>
            <p className="font-medium">
              {request.pickupAddress || "N/A"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">City</p>
            <p className="font-medium">
              {request.city || "N/A"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Area</p>
            <p className="font-medium">
              {request.area?.name || "N/A"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Preferred Date</p>
            <p className="font-medium">
              {formatDate(request.preferredDate)}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Preferred Time</p>
            <p className="font-medium">
              {request.preferredTimeSlot || "N/A"}
            </p>
          </div>

          <div className="sm:col-span-2">
            <p className="text-sm text-gray-500">Instructions</p>
            <p className="font-medium">
              {request.instructions || "N/A"}
            </p>
          </div>
        </div>
      </div>

      {/* Waste Categories */}
      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
          <Package size={20} className="text-green-700" />
          Waste Categories
        </h2>

        {categories.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-3">Category</th>
                  <th className="p-3">Estimated Weight</th>
                  <th className="p-3">Price / KG</th>
                  <th className="p-3">Estimated Fee</th>
                </tr>
              </thead>

              <tbody>
                {categories.map((category, index) => (
                  <tr key={index} className="border-t">
                    <td className="p-3 font-medium">
                      {category.categoryName || "N/A"}
                    </td>

                    <td className="p-3">
                      {category.estimatedWeight ?? 0} KG
                    </td>

                    <td className="p-3">
                      ৳{category.pricePerKg ?? 0}
                    </td>

                    <td className="p-3">
                      ৳{category.estimatedFee ?? 0}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-gray-500">
            No category information available.
          </p>
        )}
      </div>

      {/* Recycling Information */}
      {hasRecyclingInfo && (
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
            <Recycle size={20} className="text-green-700" />
            Recycling Information
          </h2>

          {request.recyclingStatus && (
            <div className="mb-4">
              <p className="text-sm text-gray-500">
                Overall Recycling Status
              </p>
              <span className="mt-1 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                {request.recyclingStatus}
              </span>
            </div>
          )}

          <div className="space-y-4">
            {categories.map((category, index) => {
              const hasCategoryRecyclingInfo =
                category.recyclingStatus !== undefined ||
                category.recyclableWeight !== undefined ||
                category.nonRecyclableWeight !== undefined;

              if (!hasCategoryRecyclingInfo) return null;

              return (
                <div
                  key={index}
                  className="rounded-lg border border-gray-200 p-4"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-gray-800">
                      {category.categoryName || "Waste Category"}
                    </h3>

                    {category.recyclingStatus && (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                        {category.recyclingStatus}
                      </span>
                    )}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <p className="text-sm text-gray-500">
                        Actual Weight
                      </p>
                      <p className="font-medium">
                        {category.actualWeight ?? 0} KG
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        Recyclable Weight
                      </p>
                      <p className="font-medium text-green-700">
                        {category.recyclableWeight ?? 0} KG
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        Non-Recyclable Weight
                      </p>
                      <p className="font-medium">
                        {category.nonRecyclableWeight ?? 0} KG
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {request.recyclingNotes && (
            <div className="mt-4 rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">
                Recycling Notes
              </p>
              <p className="mt-1 text-gray-800">
                {request.recyclingNotes}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Fee and Payment */}
      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
          <CreditCard size={20} className="text-green-700" />
          Payment Information
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Estimated Fee</p>
            <p className="text-xl font-bold text-green-700">
              ৳{request.estimatedTotalFee ?? 0}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Final Fee</p>
            <p className="text-xl font-bold text-gray-800">
              {request.finalFee != null
                ? `৳${request.finalFee}`
                : "Not calculated"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Request Status</p>
            <p className="font-medium">{request.status}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Payment Status</p>
            <p className="font-medium">{request.paymentStatus}</p>
          </div>
        </div>
      </div>

      {/* Request Information */}
      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
          <ClipboardList size={20} className="text-green-700" />
          Request Information
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Request Date</p>
            <p className="font-medium">
              {formatDate(request.createdAt)}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Total Estimated Weight
            </p>
            <p className="font-medium">
              {totalEstimatedWeight} KG
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Assigned Operator</p>
            <p className="font-medium">
              {request.operator?.name || request.operatorName || "Not assigned"}
            </p>
          </div>
        </div>
      </div>

      {/* Approve / Reject Section */}
      {request.status === "REQUESTED" && (
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">
            Manage Request
          </h2>

          {actionError && (
            <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {actionError}
            </p>
          )}

          {success && (
            <p className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {success}
            </p>
          )}

          {/* Approve and Assign */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-700">
              Assign an Operator
            </h3>

            <select
              value={selectedOperator}
              onChange={(e) => setSelectedOperator(e.target.value)}
              disabled={actionLoading || operators.length === 0}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-600"
            >
              <option value="">Select an active operator</option>

              {operators.map((operator) => (
                <option key={operator._id} value={operator._id}>
                  {operator.name} - {operator.email}
                </option>
              ))}
            </select>

            {operators.length === 0 && (
              <p className="text-sm text-red-500">
                No active operators available.
              </p>
            )}

            <button
              onClick={handleApprove}
              disabled={actionLoading || !selectedOperator}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-3 font-medium text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {actionLoading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <CheckCircle size={18} />
              )}
              Approve & Assign Operator
            </button>
          </div>

          <div className="my-6 border-t" />

          {/* Reject Request */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-700">
              Reject Request
            </h3>

            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Write the reason for rejecting this request..."
              rows={3}
              disabled={actionLoading}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-500"
            />

            <button
              onClick={handleReject}
              disabled={actionLoading || !rejectionReason.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {actionLoading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <XCircle size={18} />
              )}
              Reject Request
            </button>
          </div>
        </div>
      )}

      {/* Existing Rejection Reason */}
      {request.status === "REJECTED" && request.rejectionReason && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5">
          <h2 className="font-semibold text-red-700">
            Rejection Reason
          </h2>
          <p className="mt-2 text-sm text-red-600">
            {request.rejectionReason}
          </p>
        </div>
      )}

      {/* Action Messages after status change */}
      {request.status !== "REQUESTED" && success && (
        <p className="rounded-lg bg-green-50 p-4 text-sm text-green-700">
          {success}
        </p>
      )}

    </div>
  );
}

export default function AdminRequestDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-100 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-green-700" />
        </div>
      }
    >
      <AdminRequestDetailsContent />
    </Suspense>
  );
}
