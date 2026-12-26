
"use client";

import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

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
  Tags,
  Plus,
  Pencil,
  Trash2,
  Package,
  CheckCircle,
  XCircle,
} from "lucide-react";
import Image from "next/image";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [currentImage, setCurrentImage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    pricePerKg: "",
    isActive: true,
  });

  const fetchCategories = useCallback(async () => {
    try {
      const result = await apiRequest("/admin/categories");
      setCategories(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCategories();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchCategories]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG and WebP images are allowed!");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB!");
      e.target.value = "";
      return;
    }

    setError("");
    setImageFile(file);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      pricePerKg: "",
      isActive: true,
    });

    setImageFile(null);
    setCurrentImage("");
    setEditingId(null);

    const imageInput = document.getElementById("image");

    if (imageInput) {
      imageInput.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setSaving(true);

    try {
      if (!editingId && !imageFile) {
        setError("Please select a category image!");
        setSaving(false);
        return;
      }

      const payload = new FormData();

      payload.append("name", formData.name);
      payload.append("description", formData.description);
      payload.append("pricePerKg", formData.pricePerKg);
      payload.append("isActive", String(formData.isActive));

      if (imageFile) {
        payload.append("image", imageFile);
      }

      if (editingId) {
        await apiRequest(`/admin/categories/${editingId}`, {
          method: "PATCH",
          body: payload,
        });

        setMessage("Category updated successfully!");
      } else {
        await apiRequest("/admin/categories", {
          method: "POST",
          body: payload,
        });

        setMessage("Category created successfully!");
      }

      resetForm();
      await fetchCategories();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (category) => {
    setEditingId(category._id);

    setFormData({
      name: category.name,
      description: category.description,
      pricePerKg: String(category.pricePerKg),
      isActive: category.isActive,
    });

    setCurrentImage(category.image);
    setImageFile(null);

    setMessage("");
    setError("");
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await apiRequest(`/admin/categories/${id}`, {
        method: "DELETE",
      });

      setMessage("Category deleted successfully!");

      await fetchCategories();

      if (editingId === id) {
        resetForm();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const activeCategories = categories.filter(
    (category) => category.isActive
  ).length;

  const inactiveCategories = categories.length - activeCategories;

  return (
    <div className="space-y-6 p-4 md:p-8">

      <div>
        <div className="flex items-center gap-2">
          <Tags className="h-7 w-7 text-primary" />

          <h1 className="text-2xl font-bold tracking-tight">
            Category Management
          </h1>
        </div>

        <p className="mt-2 text-muted-foreground">
          Create and manage waste collection categories and pricing.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {message && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {message}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Categories
            </CardTitle>
            <Package className="h-5 w-5 text-muted-foreground" />
          </CardHeader>

          <CardContent>
            <div className="text-2xl font-bold">
              {categories.length}
            </div>
            <p className="text-xs text-muted-foreground">
              All waste categories
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Active Categories
            </CardTitle>
            <CheckCircle className="h-5 w-5 text-green-600" />
          </CardHeader>

          <CardContent>
            <div className="text-2xl font-bold">
              {activeCategories}
            </div>
            <p className="text-xs text-muted-foreground">
              Available for collection
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Inactive Categories
            </CardTitle>
            <XCircle className="h-5 w-5 text-muted-foreground" />
          </CardHeader>

          <CardContent>
            <div className="text-2xl font-bold">
              {inactiveCategories}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently unavailable
            </p>
          </CardContent>
        </Card>

      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Plus className="h-5 w-5" />

            <CardTitle>
              {editingId ? "Update Category" : "Create New Category"}
            </CardTitle>
          </div>

          <CardDescription>
            Enter category information and upload its image.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="grid gap-4 md:grid-cols-2">

              <div className="space-y-2">
                <Label htmlFor="name">
                  Category Name
                </Label>

                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter category name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pricePerKg">
                  Price Per Kg
                </Label>

                <Input
                  id="pricePerKg"
                  name="pricePerKg"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={formData.pricePerKg}
                  onChange={handleChange}
                  placeholder="Enter price per kg"
                  required
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="description">
                  Description
                </Label>

                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter category description"
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="image">
                  Category Image
                </Label>

                <Input
                  id="image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  required={!editingId}
                />

                <p className="text-xs text-muted-foreground">
                  JPG, PNG or WebP. Maximum size: 5 MB.
                </p>

                {currentImage && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">
                      Current Image
                    </p>

                   <Image
  src={currentImage}
  alt="Current category"
  width={96}
  height={96}
  unoptimized
  className="h-24 w-24 rounded-lg border object-cover"
/>
                  </div>
                )}

                {imageFile && (
                  <p className="text-sm text-green-600">
                    Selected: {imageFile.name}
                  </p>
                )}
              </div>

            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="isActive"
                checked={formData.isActive}
                onCheckedChange={(checked) =>
                  setFormData({
                    ...formData,
                    isActive: checked === true,
                  })
                }
              />

              <Label htmlFor="isActive">
                Active Category
              </Label>
            </div>

            <div className="flex flex-wrap gap-3">

              <Button type="submit" disabled={saving}>
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Category"
                    : "Create Category"}
              </Button>

              {editingId && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                >
                  Cancel
                </Button>
              )}

            </div>

          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            All Categories
          </CardTitle>

          <CardDescription>
            View, edit and delete existing waste categories.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {loading ? (
            <p className="py-8 text-center text-muted-foreground">
              Loading categories...
            </p>
          ) : categories.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">
              No categories found.
            </p>
          ) : (
            <div className="overflow-x-auto">

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category Name</TableHead>
                    <TableHead>Price / Kg</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {categories.map((category) => (
                    <TableRow key={category._id}>

                      <TableCell className="font-medium">
                        {category.name}
                      </TableCell>

                      <TableCell>
                        {category.pricePerKg}
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant={
                            category.isActive ? "default" : "outline"
                          }
                        >
                          {category.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <div className="flex justify-end gap-2">

                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(category)}
                          >
                            <Pencil className="mr-1 h-4 w-4" />
                            Edit
                          </Button>

                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(category._id)}
                          >
                            <Trash2 className="mr-1 h-4 w-4" />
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
  );
}
