"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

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
import { Textarea } from "@/components/ui/textarea";

import { Loader2, Recycle } from "lucide-react";

export default function RequestPickupPage() {
  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [selectedCategories, setSelectedCategories] = useState([]);

  const [formData, setFormData] = useState({
    pickupAddress: "",
    city: "",
    areaId: "",
    preferredDate: "",
    preferredTimeSlot: "",
    instructions: "",
    description: "",
  });

 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoryResult, areaResult] = await Promise.all([
          apiRequest("/admin/categories/active"),
          apiRequest("/admin/areas"),
        ]);

        setCategories(categoryResult.data || []);

        const activeAreas = (areaResult.data || []).filter(
          (area) => area.status === "Active"
        );

        setAreas(activeAreas);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

 
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 
  const handleCategoryChange = (categoryId, checked) => {
    if (checked) {
      setSelectedCategories((prev) => [
        ...prev,
        {
          categoryId,
          estimatedWeight: "",
        },
      ]);
    } else {
      setSelectedCategories((prev) =>
        prev.filter((item) => item.categoryId !== categoryId)
      );
    }
  };


  const handleWeightChange = (categoryId, weight) => {
    setSelectedCategories((prev) =>
      prev.map((item) =>
        item.categoryId === categoryId
          ? { ...item, estimatedWeight: weight }
          : item
      )
    );
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (selectedCategories.length === 0) {
      setError("Please select at least one waste category!");
      return;
    }

    const invalidWeight = selectedCategories.some(
      (item) =>
        !item.estimatedWeight ||
        Number(item.estimatedWeight) <= 0
    );

    if (invalidWeight) {
      setError("Please provide a valid estimated weight for every category!");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        ...formData,
        selectedCategories,
      };

      const result = await apiRequest("/customer/requests", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      setMessage(
        `Request created successfully! Request Number: ${result.data.requestNumber}`
      );

      setSelectedCategories([]);

      setFormData({
        pickupAddress: "",
        city: "",
        areaId: "",
        preferredDate: "",
        preferredTimeSlot: "",
        instructions: "",
        description: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-2">
        <Loader2 className="size-5 animate-spin" />
        Loading form...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-muted/40 p-4 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6">

        <div>
          <div className="flex items-center gap-2">
            <Recycle className="size-7 text-primary" />

            <h1 className="text-3xl font-bold">
              Request Waste Pickup
            </h1>
          </div>

          <p className="mt-2 text-muted-foreground">
            Select your waste categories and provide pickup information.
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {message && (
          <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-700">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Waste Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Waste Categories</CardTitle>

              <CardDescription>
                Select one or more waste categories and enter estimated weight.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">

              {categories.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No active categories available.
                </p>
              ) : (
                categories.map((category) => {
                  const selected = selectedCategories.find(
                    (item) => item.categoryId === category._id
                  );

                  return (
                    <div
                      key={category._id}
                      className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={!!selected}
                          onChange={(e) =>
                            handleCategoryChange(
                              category._id,
                              e.target.checked
                            )
                          }
                          className="mt-1 size-4"
                        />

                        <div>
                          <p className="font-medium">
                            {category.name}
                          </p>

                          <p className="text-sm text-muted-foreground">
                            Price: {category.pricePerKg} per kg
                          </p>

                          <p className="text-sm text-muted-foreground">
                            {category.description}
                          </p>
                        </div>
                      </div>

                      {selected && (
                        <div className="w-full space-y-2 sm:max-w-40">
                          <Label>
                            Estimated Weight (Kg)
                          </Label>

                          <Input
                            type="number"
                            min="0.01"
                            step="0.01"
                            placeholder="Weight in kg"
                            value={selected.estimatedWeight}
                            onChange={(e) =>
                              handleWeightChange(
                                category._id,
                                e.target.value
                              )
                            }
                            required
                          />
                        </div>
                      )}
                    </div>
                  );
                })
              )}

            </CardContent>
          </Card>

          {/* Pickup Information */}
          <Card>
            <CardHeader>
              <CardTitle>Pickup Information</CardTitle>

              <CardDescription>
                Provide your pickup location and preferred schedule.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">

              <div className="space-y-2">
                <Label htmlFor="pickupAddress">
                  Pickup Address
                </Label>

                <Input
                  id="pickupAddress"
                  name="pickupAddress"
                  value={formData.pickupAddress}
                  onChange={handleChange}
                  placeholder="Enter your full pickup address"
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">

                <div className="space-y-2">
                  <Label htmlFor="city">
                    City
                  </Label>

                  <Input
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter your city"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="areaId">
                    Select Area
                  </Label>

                  <select
                    id="areaId"
                    name="areaId"
                    value={formData.areaId}
                    onChange={handleChange}
                    required
                    className="h-10 w-full rounded-md border bg-background px-3 text-sm"
                  >
                    <option value="">
                      Select an area
                    </option>

                    {areas.map((area) => (
                      <option key={area._id} value={area._id}>
                        {area.name} - {area.city}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              <div className="grid gap-4 md:grid-cols-2">

                <div className="space-y-2">
                  <Label htmlFor="preferredDate">
                    Preferred Pickup Date
                  </Label>

                  <Input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    value={formData.preferredDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferredTimeSlot">
                    Preferred Time Slot
                  </Label>

                  <select
                    id="preferredTimeSlot"
                    name="preferredTimeSlot"
                    value={formData.preferredTimeSlot}
                    onChange={handleChange}
                    required
                    className="h-10 w-full rounded-md border bg-background px-3 text-sm"
                  >
                    <option value="">
                      Select a time slot
                    </option>

                    <option value="Morning">
                      Morning
                    </option>

                    <option value="Afternoon">
                      Afternoon
                    </option>

                    <option value="Evening">
                      Evening
                    </option>
                  </select>
                </div>

              </div>

              <div className="space-y-2">
                <Label htmlFor="description">
                  Waste Description (Optional)
                </Label>

                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your waste"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="instructions">
                  Additional Instructions (Optional)
                </Label>

                <Textarea
                  id="instructions"
                  name="instructions"
                  value={formData.instructions}
                  onChange={handleChange}
                  placeholder="Any special pickup instructions"
                  rows={3}
                />
              </div>

            </CardContent>
          </Card>

          <Button
            type="submit"
            disabled={saving || categories.length === 0 || areas.length === 0}
            className="w-full sm:w-auto"
          >
            {saving && (
              <Loader2 className="mr-2 size-4 animate-spin" />
            )}

            {saving ? "Submitting..." : "Submit Pickup Request"}
          </Button>

        </form>
      </div>
    </main>
  );
}
