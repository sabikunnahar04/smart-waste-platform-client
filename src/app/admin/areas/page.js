
"use client";

import { useCallback, useEffect, useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

import {
  MapPin,
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  Building2,
} from "lucide-react";

export default function AdminAreasPage() {
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    city: "",
    description: "",
    status: "Active",
  });

  // Fetch all areas
  const fetchAreas = useCallback(async () => {
    try {
      const result = await apiRequest("/admin/areas");
      setAreas(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchAreas();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchAreas]);

  // Handle text input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle status change
  const handleStatusChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      status: value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      city: "",
      description: "",
      status: "Active",
    });

    setEditingId(null);
  };

  // Create or update area
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setSaving(true);

    try {
      const payload = {
        name: formData.name,
        city: formData.city,
        description: formData.description,
        status: formData.status,
      };

      if (editingId) {
        await apiRequest(`/admin/areas/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });

        setMessage("Area updated successfully!");
      } else {
        await apiRequest("/admin/areas", {
          method: "POST",
          body: JSON.stringify(payload),
        });

        setMessage("Area created successfully!");
      }

      resetForm();
      await fetchAreas();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Edit area
  const handleEdit = (area) => {
    setEditingId(area._id);

    setFormData({
      name: area.name,
      city: area.city,
      description: area.description,
      status: area.status,
    });

    setError("");
    setMessage("");
  };

  // Delete area
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this area?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await apiRequest(`/admin/areas/${id}`, {
        method: "DELETE",
      });

      setMessage("Area deleted successfully!");

      await fetchAreas();

      if (editingId === id) {
        resetForm();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const activeAreas = areas.filter(
    (area) => area.status === "Active"
  ).length;

  const inactiveAreas = areas.length - activeAreas;

  return (
    <main className="min-h-screen bg-muted/40 p-4 md:p-8">
      <div className="mx-auto max-w-6xl space-y-6">

        {/* Page Heading */}
        <div>
          <div className="flex items-center gap-2">
            <MapPin className="size-7 text-primary" />

            <h1 className="text-3xl font-bold tracking-tight">
              Manage Areas
            </h1>
          </div>

          <p className="mt-2 text-muted-foreground">
            Create and manage waste collection service areas.
          </p>
        </div>

        {/* Success and Error Messages */}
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

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-3">

          <Card>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">
                  Total Areas
                </p>

                <p className="mt-2 text-2xl font-bold">
                  {areas.length}
                </p>
              </div>

              <Building2 className="size-8 text-muted-foreground" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">
                  Active Areas
                </p>

                <p className="mt-2 text-2xl font-bold">
                  {activeAreas}
                </p>
              </div>

              <MapPin className="size-8 text-green-600" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">
                  Inactive Areas
                </p>

                <p className="mt-2 text-2xl font-bold">
                  {inactiveAreas}
                </p>
              </div>

              <MapPin className="size-8 text-muted-foreground" />
            </CardContent>
          </Card>

        </div>

        {/* Area Form */}
        <Card>
          <CardHeader>
            <CardTitle>
              {editingId ? "Update Area" : "Create New Area"}
            </CardTitle>

            <CardDescription>
              {editingId
                ? "Update the selected service area information."
                : "Add a new waste collection service area."}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid gap-5 md:grid-cols-2">

                <div className="space-y-2">
                  <Label htmlFor="name">Area Name</Label>

                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter area name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City / District</Label>

                  <Input
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter city or district"
                    required
                  />
                </div>

              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>

                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter area description"
                  rows={3}
                  required
                />
              </div>

              <div className="max-w-sm space-y-2">
                <Label>Status</Label>

                <Select
                  value={formData.status}
                  onValueChange={handleStatusChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-wrap gap-3">

                <Button type="submit" disabled={saving}>
                  {saving ? (
                    <Loader2 className="mr-2 size-4 animate-spin" />
                  ) : editingId ? (
                    <Pencil className="mr-2 size-4" />
                  ) : (
                    <Plus className="mr-2 size-4" />
                  )}

                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Area"
                      : "Create Area"}
                </Button>

                {editingId && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={resetForm}
                  >
                    <X className="mr-2 size-4" />
                    Cancel
                  </Button>
                )}

              </div>
            </form>
          </CardContent>
        </Card>

        {/* All Areas Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Areas</CardTitle>

            <CardDescription>
              View and manage all waste collection service areas.
            </CardDescription>
          </CardHeader>

          <CardContent>

            {loading ? (
              <div className="flex items-center justify-center gap-2 py-10 text-muted-foreground">
                <Loader2 className="size-5 animate-spin" />
                Loading areas...
              </div>
            ) : areas.length === 0 ? (
              <p className="py-10 text-center text-muted-foreground">
                No areas found.
              </p>
            ) : (
              <div className="overflow-x-auto">

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Area Name</TableHead>
                      <TableHead>City / District</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {areas.map((area) => (
                      <TableRow key={area._id}>

                        <TableCell className="font-medium">
                          {area.name}
                        </TableCell>

                        <TableCell>{area.city}</TableCell>

                        <TableCell className="max-w-xs truncate">
                          {area.description}
                        </TableCell>

                        <TableCell>
                          <Badge
                            variant={
                              area.status === "Active"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {area.status}
                          </Badge>
                        </TableCell>

                        <TableCell>
                          <div className="flex justify-end gap-2">

                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(area)}
                            >
                              <Pencil className="mr-1 size-4" />
                              Edit
                            </Button>

                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDelete(area._id)}
                            >
                              <Trash2 className="mr-1 size-4" />
                              Delete
                            </Button>

                          </div>
                        </TableCell>

                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

              </div>
            )}

          </CardContent>
        </Card>

      </div>
    </main>
  );
}
