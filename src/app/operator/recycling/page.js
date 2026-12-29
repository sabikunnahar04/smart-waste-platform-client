"use client";

import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import {
  Recycle,
  Loader2,
  RefreshCw,
  ClipboardList,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function OperatorRecyclingPage() {
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [recyclingCenters, setRecyclingCenters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [centersLoading, setCentersLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest(
        "/operator/requests?status=PAID&limit=10"
      );

      setRequests(response.data?.requests || []);
    } catch (err) {
      setError(err.message || "Failed to load paid requests!");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRecyclingCenters = useCallback(async () => {
    try {
      setCentersLoading(true);

      const response = await apiRequest(
        "/operator/recycling-centers"
      );

      setRecyclingCenters(response.data || []);
    } catch (err) {
      setError(err.message || "Failed to load recycling centers!");
    } finally {
      setCentersLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRequests();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchRequests]);

  const handleSelectRequest = async (requestId) => {
    try {
      setDetailsLoading(true);
      setError("");
      setSuccess("");

      const response = await apiRequest(
        `/operator/requests/${requestId}`
      );

      setSelectedRequest(response.data);

      await fetchRecyclingCenters();
    } catch (err) {
      setError(err.message || "Failed to load request details!");
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleRecyclingSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const formData = new FormData(e.currentTarget);

      const recyclingCategories = selectedRequest.categories.map(
        (category) => ({
          categoryId: String(category.categoryId),
          recyclableWeight: Number(
            formData.get(`recyclable-${category.categoryId}`)
          ),
          nonRecyclableWeight: Number(
            formData.get(`nonRecyclable-${category.categoryId}`)
          ),
          processingStatus: formData.get(
            `status-${category.categoryId}`
          ),
        })
      );

      const recyclingCenterId = formData.get("recyclingCenterId");

      const response = await apiRequest(
        `/operator/requests/${selectedRequest._id}/recycling`,
        {
          method: "PATCH",
          body: JSON.stringify({
            categories: recyclingCategories,
            recyclingNotes: formData.get("recyclingNotes"),
            recyclingCenterId: recyclingCenterId || null,
          }),
        }
      );

      setSelectedRequest(response.data);

      setSuccess(
        response.data.status === "COMPLETED"
          ? "All categories processed! Request completed successfully."
          : "Recycling information saved successfully!"
      );

      await fetchRequests();

      if (response.data.status === "COMPLETED") {
        setSelectedRequest(null);
      }
    } catch (err) {
      setError(err.message || "Failed to save recycling information!");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-green-700" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#173F31] md:text-3xl">
              Waste Recycling
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Record recyclable and non-recyclable waste after payment.
            </p>
          </div>

          <Button
            variant="outline"
            onClick={fetchRequests}
            disabled={loading}
          >
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </Button>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            <CheckCircle size={18} />
            {success}
          </div>
        )}

        {!selectedRequest ? (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="text-green-700" size={21} />
                Paid Requests
              </CardTitle>
              <CardDescription>
                Select a paid request to record its recycling information.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {requests.length === 0 ? (
                <div className="py-12 text-center">
                  <Recycle
                    size={42}
                    className="mx-auto mb-3 text-gray-300"
                  />
                  <h3 className="font-semibold text-gray-700">
                    No Paid Requests Found
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Paid requests assigned to you will appear here.
                  </p>
                </div>
              ) : (
                requests.map((request) => (
                  <div
                    key={request._id}
                    className="flex flex-col justify-between gap-4 rounded-xl border bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {request.requestNumber}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Customer: {request.customer?.name || "N/A"}
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        Actual Weight: {request.actualTotalWeight ?? 0} kg
                      </p>
                    </div>

                    <Button
                      onClick={() => handleSelectRequest(request._id)}
                      className="bg-green-700 hover:bg-green-800"
                      disabled={detailsLoading}
                    >
                      {detailsLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Recycle size={16} className="mr-2" />
                      )}
                      Record Recycling
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        ) : (
          <>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedRequest(null);
                setError("");
                setSuccess("");
              }}
            >
              <ArrowLeft size={16} className="mr-2" />
              Back to Paid Requests
            </Button>

            <Card>
              <CardHeader>
                <CardTitle>
                  Request: {selectedRequest.requestNumber}
                </CardTitle>
                <CardDescription>
                  Enter recycling weights for each collected category.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form
                  onSubmit={handleRecyclingSubmit}
                  className="space-y-5"
                >
                  {/* Recycling Center Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="recyclingCenterId">
                      Recycling Center (Optional)
                    </Label>

                    <select
                      id="recyclingCenterId"
                      name="recyclingCenterId"
                      defaultValue={
                        selectedRequest.recyclingCenter?.centerId
                          ? String(selectedRequest.recyclingCenter.centerId)
                          : ""
                      }
                      disabled={centersLoading}
                      className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                    >
                      <option value="">
                        {centersLoading
                          ? "Loading recycling centers..."
                          : "Select a recycling center (Optional)"}
                      </option>

                      {recyclingCenters.map((center) => (
                        <option
                          key={center._id}
                          value={center._id}
                        >
                          {center.name} - {center.location}
                        </option>
                      ))}
                    </select>

                    <p className="text-xs text-gray-500">
                      Select the center where this waste is processed.
                    </p>
                  </div>

                  {selectedRequest.categories?.map((category, index) => (
                    <div
                      key={category.categoryId || index}
                      className="space-y-4 rounded-xl border bg-white p-4"
                    >
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {category.name ||
                            category.categoryName ||
                            "Waste Category"}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          Actual Collected Weight:{" "}
                          {category.actualWeight ?? 0} kg
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label
                            htmlFor={`recyclable-${category.categoryId}`}
                          >
                            Recyclable Weight (kg)
                          </Label>

                          <Input
                            id={`recyclable-${category.categoryId}`}
                            name={`recyclable-${category.categoryId}`}
                            type="number"
                            min="0"
                            step="0.01"
                            defaultValue={category.recyclableWeight ?? ""}
                            placeholder="Enter recyclable weight"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label
                            htmlFor={`nonRecyclable-${category.categoryId}`}
                          >
                            Non-Recyclable Weight (kg)
                          </Label>

                          <Input
                            id={`nonRecyclable-${category.categoryId}`}
                            name={`nonRecyclable-${category.categoryId}`}
                            type="number"
                            min="0"
                            step="0.01"
                            defaultValue={
                              category.nonRecyclableWeight ?? ""
                            }
                            placeholder="Enter non-recyclable weight"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`status-${category.categoryId}`}>
                          Processing Status
                        </Label>

                        <select
                          id={`status-${category.categoryId}`}
                          name={`status-${category.categoryId}`}
                          defaultValue={category.recyclingStatus || "PENDING"}
                          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                        >
                          <option value="PENDING">Pending</option>
                          <option value="PROCESSED">Processed</option>
                        </select>
                      </div>
                    </div>
                  ))}

                  <div className="space-y-2">
                    <Label htmlFor="recyclingNotes">
                      Processing Notes (Optional)
                    </Label>

                    <textarea
                      id="recyclingNotes"
                      name="recyclingNotes"
                      rows={3}
                      defaultValue={selectedRequest.recyclingNotes || ""}
                      placeholder="Enter recycling or sorting notes..."
                      className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:border-green-700"
                    />
                  </div>

                  <p className="text-sm text-gray-500">
                    Note: Recyclable Weight + Non-Recyclable Weight must
                    equal the actual collected weight for each category.
                  </p>

                  <Button
                    type="submit"
                    disabled={
                      saving ||
                      !selectedRequest.categories?.length ||
                      centersLoading
                    }
                    className="w-full bg-green-700 hover:bg-green-800 sm:w-auto"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      "Save Recycling Information"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}