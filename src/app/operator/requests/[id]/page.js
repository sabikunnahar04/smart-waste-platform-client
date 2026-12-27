
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { apiRequest } from "@/lib/api";

import {
  ArrowLeft,
  Loader2,
  MapPin,
  CalendarDays,
  User,
  Package,
  Phone,
  Mail,
  Weight,
  CreditCard,
  ClipboardList,
  Recycle,
  Clock,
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

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-green-50 p-2 text-green-700">
        <Icon size={18} />
      </div>

      <div className="min-w-0">
        <p className="text-sm text-gray-500">{label}</p>
        <p className="break-words font-medium text-gray-800">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

function OperatorRequestDetailsContent() {
  const { id } = useParams();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [scheduleLoading, setScheduleLoading] = useState(false);
  const [scheduleError, setScheduleError] = useState("");
  const [scheduleSuccess, setScheduleSuccess] = useState("");

  const [collectionLoading, setCollectionLoading] = useState(false);
  const [collectionError, setCollectionError] = useState("");
  const [collectionSuccess, setCollectionSuccess] = useState("");

  // Fetch request details
  useEffect(() => {
    let isMounted = true;

    const fetchRequestDetails = async () => {
      try {
        const response = await apiRequest(`/operator/requests/${id}`);

        if (isMounted) {
          setRequest(response.data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load request details!");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (id) {
      fetchRequestDetails();
    }

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Schedule Pickup
  const handleSchedulePickup = async (e) => {
    e.preventDefault();

    try {
      setScheduleLoading(true);
      setScheduleError("");
      setScheduleSuccess("");

      const response = await apiRequest(
        `/operator/requests/${id}/schedule`,
        {
          method: "PATCH",
          body: JSON.stringify({
            scheduledDate,
            scheduledTime,
          }),
        }
      );

      setRequest(response.data);
      setScheduleSuccess("Pickup scheduled successfully!");
    } catch (err) {
      setScheduleError(err.message || "Failed to schedule pickup!");
    } finally {
      setScheduleLoading(false);
    }
  };

  // Record Waste Collection
  const handleCollection = async (e) => {
    e.preventDefault();

    try {
      setCollectionLoading(true);
      setCollectionError("");
      setCollectionSuccess("");

      const formData = new FormData(e.currentTarget);

      const collectionCategories = categories.map((category) => ({
        categoryId: String(category.categoryId),
        actualWeight: Number(
          formData.get(`actualWeight-${category.categoryId}`)
        ),
      }));

      const response = await apiRequest(
        `/operator/requests/${id}/collect`,
        {
          method: "PATCH",
          body: JSON.stringify({
            categories: collectionCategories,
            collectionNotes: formData.get("collectionNotes"),
          }),
        }
      );

      setRequest(response.data);
      setCollectionSuccess("Waste collection recorded successfully!");
    } catch (err) {
      setCollectionError(
        err.message || "Failed to record waste collection!"
      );
    } finally {
      setCollectionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-green-700" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-5 p-4 md:p-6">
        <Link
          href="/operator/requests"
          className="inline-flex items-center gap-2 text-sm font-medium text-green-700 hover:text-green-900"
        >
          <ArrowLeft size={18} />
          Back to Assigned Requests
        </Link>

        <Card>
          <CardContent className="py-10 text-center">
            <p className="font-medium text-red-600">{error}</p>

            <Button
              onClick={() => window.location.reload()}
              className="mt-4 bg-green-700 hover:bg-green-800"
            >
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!request) return null;

  const categories = request.categories || [];

  const statusColors = {
    REQUESTED: "bg-yellow-100 text-yellow-800",
    APPROVED: "bg-blue-100 text-blue-800",
    SCHEDULED: "bg-purple-100 text-purple-800",
    COLLECTED: "bg-green-100 text-green-800",
    AWAITING_PAYMENT: "bg-orange-100 text-orange-800",
    PAID: "bg-emerald-100 text-emerald-800",
    COMPLETED: "bg-green-100 text-green-800",
    CANCELLED: "bg-gray-100 text-gray-700",
    REJECTED: "bg-red-100 text-red-800",
  };

  const formatDate = (date) => {
    if (!date) return "Not provided";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const pickupAddress =
    typeof request.pickupAddress === "object"
      ? request.pickupAddress?.address
      : request.pickupAddress;

  const pickupArea =
    typeof request.pickupAddress === "object"
      ? request.pickupAddress?.area
      : request.area?.name;

  return (
    <div className="space-y-6 p-4 md:p-6">

      {/* Page Header */}
      <div>
        <Link
          href="/operator/requests"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-green-700 hover:text-green-900"
        >
          <ArrowLeft size={18} />
          Back to Assigned Requests
        </Link>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Request Details
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Request Number: {request.requestNumber || "N/A"}
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${
              statusColors[request.status] || "bg-gray-100 text-gray-700"
            }`}
          >
            {request.status || "UNKNOWN"}
          </span>
        </div>
      </div>

     
      {request.status === "APPROVED" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="text-green-700" size={20} />
              Schedule Pickup
            </CardTitle>

            <CardDescription>
              Select the pickup date and time.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSchedulePickup} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="scheduledDate">Pickup Date</Label>

                  <Input
                    id="scheduledDate"
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="scheduledTime">Pickup Time</Label>

                  <Input
                    id="scheduledTime"
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    required
                  />
                </div>
              </div>

              {scheduleError && (
                <p className="text-sm font-medium text-red-600">
                  {scheduleError}
                </p>
              )}

              {scheduleSuccess && (
                <p className="text-sm font-medium text-green-700">
                  {scheduleSuccess}
                </p>
              )}

              <Button
                type="submit"
                disabled={scheduleLoading || !scheduledDate || !scheduledTime}
                className="bg-green-700 hover:bg-green-800"
              >
                {scheduleLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Scheduling...
                  </>
                ) : (
                  "Schedule Pickup"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Scheduled Pickup Information */}
      {request.scheduledDate && (
        <Card>
          <CardHeader>
            <CardTitle className="text-green-800">
              Pickup Scheduled
            </CardTitle>

            <CardDescription>
              The pickup date and time have been saved.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-5 sm:grid-cols-2">
            <InfoItem
              icon={CalendarDays}
              label="Scheduled Date"
              value={formatDate(request.scheduledDate)}
            />

            <InfoItem
              icon={Clock}
              label="Scheduled Time"
              value={request.scheduledTime}
            />
          </CardContent>
        </Card>
      )}

     
      {request.status === "SCHEDULED" ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Recycle className="text-green-700" size={20} />
              Record Waste Collection
            </CardTitle>
            <CardDescription>
              Enter the actual collected weight for each waste category.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleCollection} className="space-y-5">
              {categories.map((category, index) => (
                <div
                  key={category.categoryId || index}
                  className="space-y-3 rounded-lg border p-4"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {category.name ||
                        category.categoryName ||
                        "Waste Category"}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Estimated Weight:{" "}
                      {category.estimatedWeight ?? category.weight ?? 0} kg
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`actualWeight-${category.categoryId}`}>
                      Actual Weight (kg)
                    </Label>
                    <Input
                      id={`actualWeight-${category.categoryId}`}
                      name={`actualWeight-${category.categoryId}`}
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="Enter actual weight"
                      required
                    />
                  </div>
                </div>
              ))}

              <div className="space-y-2">
                <Label htmlFor="collectionNotes">
                  Collection Notes (Optional)
                </Label>
                <textarea
                  id="collectionNotes"
                  name="collectionNotes"
                  rows={3}
                  placeholder="Enter collection notes..."
                  className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:border-green-700"
                />
              </div>

              {collectionError && (
                <p className="text-sm font-medium text-red-600">
                  {collectionError}
                </p>
              )}

              {collectionSuccess && (
                <p className="text-sm font-medium text-green-700">
                  {collectionSuccess}
                </p>
              )}

              <Button
                type="submit"
                disabled={collectionLoading || categories.length === 0}
                className="bg-green-700 hover:bg-green-800"
              >
                {collectionLoading ? "Saving Collection..." : "Submit Collection"}
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : request.actualTotalWeight != null ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Recycle className="text-green-700" size={20} />
              Collection Information
            </CardTitle>
            <CardDescription>
              Actual collection details and final fee.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-5 sm:grid-cols-2">
            <InfoItem
              icon={Weight}
              label="Actual Weight"
              value={`${request.actualTotalWeight} kg`}
            />
            <InfoItem
              icon={CalendarDays}
              label="Collection Date"
              value={formatDate(request.collectedAt || request.collectionDate)}
            />
            <InfoItem
              icon={CreditCard}
              label="Final Fee"
              value={`৳${request.finalFee}`}
            />
          </CardContent>
        </Card>
      ) : null}


      {/* Customer and Pickup Information */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="text-green-700" size={20} />
              Customer Information
            </CardTitle>

            <CardDescription>
              Contact details of the customer.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <InfoItem
              icon={User}
              label="Customer Name"
              value={request.customer?.name}
            />

            <InfoItem
              icon={Mail}
              label="Email"
              value={request.customer?.email}
            />

            <InfoItem
              icon={Phone}
              label="Phone"
              value={request.customer?.phone}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="text-green-700" size={20} />
              Pickup Information
            </CardTitle>

            <CardDescription>
              Customer pickup location and preferred date.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <InfoItem
              icon={MapPin}
              label="Pickup Address"
              value={pickupAddress}
            />

            <InfoItem
              icon={MapPin}
              label="Area"
              value={pickupArea}
            />

            <InfoItem
              icon={CalendarDays}
              label="Preferred Date"
              value={formatDate(request.preferredDate)}
            />

            <InfoItem
              icon={ClipboardList}
              label="Pickup Instructions"
              value={request.instructions}
            />
          </CardContent>
        </Card>
      </div>

      {/* Waste Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="text-green-700" size={20} />
            Waste Categories
          </CardTitle>

          <CardDescription>
            Requested waste categories and their estimated weights.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {categories.length === 0 ? (
            <p className="py-4 text-center text-sm text-gray-500">
              No category information available.
            </p>
          ) : (
            <div className="space-y-3">
              {categories.map((category, index) => (
                <div
                  key={category.categoryId || category._id || index}
                  className="flex flex-col justify-between gap-3 rounded-lg border p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {category.name ||
                        category.categoryName ||
                        "Waste Category"}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Unit Price: ৳
                      {category.unitPrice ??
                        category.pricePerKg ??
                        category.pricePerUnit ??
                        0}{" "}
                      / kg
                    </p>
                  </div>

                  <div className="flex items-center gap-2 font-semibold text-green-700">
                    <Weight size={18} />

                    {category.estimatedWeight ?? category.weight ?? 0} kg
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Request Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="rounded-lg bg-green-50 p-3 text-green-700">
              <Weight size={23} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Estimated Weight</p>

              <p className="text-xl font-bold text-gray-900">
                {request.estimatedTotalWeight ??
                  categories.reduce(
                    (total, category) =>
                      total +
                      Number(category.estimatedWeight ?? category.weight ?? 0),
                    0
                  )}{" "}
                kg
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-700">
              <CreditCard size={23} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Estimated Fee</p>

              <p className="text-xl font-bold text-gray-900">
                ৳
                {request.estimatedTotalFee ??
                  request.estimatedFee ??
                  request.estimatedAmount ??
                  "N/A"}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="rounded-lg bg-orange-50 p-3 text-orange-700">
              <CreditCard size={23} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Payment Status</p>

              <p className="text-xl font-bold text-gray-900">
                {request.paymentStatus || "UNPAID"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function OperatorRequestDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-green-700" />
        </div>
      }
    >
      <OperatorRequestDetailsContent />
    </Suspense>
  );
}
