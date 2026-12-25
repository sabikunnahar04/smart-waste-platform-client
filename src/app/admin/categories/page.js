
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    pricePerKg: "",
    isActive: true,
  });

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const result = await apiRequest("/admin/categories");
      setCategories(result.data || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
  const loadCategories = async () => {
    try {
      const result = await apiRequest("/admin/categories");
      setCategories(result.data || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  loadCategories();
}, []);


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      image: "",
      pricePerKg: "",
      isActive: true,
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      const payload = {
        ...formData,
        pricePerKg: Number(formData.pricePerKg),
      };

      if (editingId) {
        await apiRequest(`/admin/categories/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        setMessage("Category updated successfully!");
      } else {
        await apiRequest("/admin/categories", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setMessage("Category created successfully!");
      }

      resetForm();
      await fetchCategories();
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (category) => {
    setEditingId(category._id);
    setFormData({
      name: category.name,
      description: category.description,
      image: category.image,
      pricePerKg: String(category.pricePerKg),
      isActive: category.isActive,
    });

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
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          Manage Categories
        </h1>

        <p className="mb-8 text-gray-600">
          Create and manage waste collection categories.
        </p>

        {error && (
          <p className="mb-4 rounded bg-red-100 p-3 text-red-700">
            {error}
          </p>
        )}

        {message && (
          <p className="mb-4 rounded bg-green-100 p-3 text-green-700">
            {message}
          </p>
        )}

        <section className="mb-8 rounded-lg bg-white p-6 shadow">
          <h2 className="mb-5 text-xl font-semibold text-gray-800">
            {editingId ? "Update Category" : "Create New Category"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Category Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded border border-gray-300 p-3"
                placeholder="Enter category name"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows="3"
                className="w-full rounded border border-gray-300 p-3"
                placeholder="Enter category description"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Category Image URL
              </label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                required
                className="w-full rounded border border-gray-300 p-3"
                placeholder="Enter image URL"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Price Per Kg
              </label>
              <input
                type="number"
                name="pricePerKg"
                value={formData.pricePerKg}
                onChange={handleChange}
                required
                min="0.01"
                step="0.01"
                className="w-full rounded border border-gray-300 p-3"
                placeholder="Enter price per kg"
              />
            </div>

            <label className="flex items-center gap-2 text-gray-700">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
              />
              Active
            </label>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded bg-green-700 px-6 py-3 font-medium text-white hover:bg-green-800 disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Category"
                    : "Create Category"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded bg-gray-500 px-6 py-3 text-white hover:bg-gray-600"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-5 text-xl font-semibold text-gray-800">
            All Categories
          </h2>

          {loading ? (
            <p className="text-gray-600">Loading categories...</p>
          ) : categories.length === 0 ? (
            <p className="text-gray-600">No categories found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b bg-gray-100">
                    <th className="p-3">Name</th>
                    <th className="p-3">Price/Kg</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {categories.map((category) => (
                    <tr key={category._id} className="border-b">
                      <td className="p-3 font-medium">
                        {category.name}
                      </td>
                      <td className="p-3">
                        {category.pricePerKg}
                      </td>
                      <td className="p-3">
                        {category.isActive ? "Active" : "Inactive"}
                      </td>
                      <td className="space-x-3 p-3">
                        <button
                          onClick={() => handleEdit(category)}
                          className="font-medium text-blue-600 hover:underline"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(category._id)}
                          className="font-medium text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
