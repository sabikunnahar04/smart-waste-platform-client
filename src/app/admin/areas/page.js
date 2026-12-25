"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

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

  // Fetch All Areas
  const fetchAreas = async () => {
    try {
      setLoading(true);

      const result = await apiRequest("/admin/areas");

      setAreas(result.data || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  const loadAreas = async () => {
    try {
      const result = await apiRequest("/admin/areas");
      setAreas(result.data || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  loadAreas();
}, []);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Reset Form
  const resetForm = () => {
    setFormData({
      name: "",
      city: "",
      description: "",
      status: "Active",
    });

    setEditingId(null);
  };

  // Create or Update Area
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
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  };

  // Edit Area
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

  // Delete Area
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
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          Manage Areas
        </h1>

        <p className="mb-8 text-gray-600">
          Create and manage waste collection service areas.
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

        {/* Area Form */}
        <section className="mb-8 rounded-lg bg-white p-6 shadow">

          <h2 className="mb-5 text-xl font-semibold text-gray-800">
            {editingId ? "Update Area" : "Create New Area"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Area Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded border border-gray-300 p-3"
                placeholder="Enter area name"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                City / District
              </label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="w-full rounded border border-gray-300 p-3"
                placeholder="Enter city or district"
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
                placeholder="Enter area description"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded border border-gray-300 p-3"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-3">

              <button
                type="submit"
                disabled={saving}
                className="rounded bg-green-700 px-6 py-3 font-medium text-white hover:bg-green-800 disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Area"
                    : "Create Area"}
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

        {/* All Areas */}
        <section className="rounded-lg bg-white p-6 shadow">

          <h2 className="mb-5 text-xl font-semibold text-gray-800">
            All Areas
          </h2>

          {loading ? (
            <p className="text-gray-600">Loading areas...</p>
          ) : areas.length === 0 ? (
            <p className="text-gray-600">No areas found.</p>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full border-collapse text-left">

                <thead>
                  <tr className="border-b bg-gray-100">
                    <th className="p-3">Area Name</th>
                    <th className="p-3">City / District</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {areas.map((area) => (
                    <tr key={area._id} className="border-b">

                      <td className="p-3 font-medium">
                        {area.name}
                      </td>

                      <td className="p-3">
                        {area.city}
                      </td>

                      <td className="p-3">
                        <span
                          className={
                            area.status === "Active"
                              ? "font-medium text-green-700"
                              : "font-medium text-red-600"
                          }
                        >
                          {area.status}
                        </span>
                      </td>

                      <td className="space-x-3 p-3">

                        <button
                          onClick={() => handleEdit(area)}
                          className="font-medium text-blue-600 hover:underline"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(area._id)}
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