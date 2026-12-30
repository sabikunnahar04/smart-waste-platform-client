
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api";
import { toast } from "sonner";
import {
  User,
  ArrowLeft,
  Save,
  Upload,
} from "lucide-react";

export default function AdminProfilePage() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <div className="p-8 text-center">Loading profile...</div>;
  }

  if (!session?.user) {
    return (
      <div className="p-8 text-center">
        Please login to view your profile.
      </div>
    );
  }

  return <ProfileForm user={session.user} />;
}

function ProfileForm({ user }) {
  const [name, setName] = useState(user.name || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(user.image || "");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG and WebP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
    toast.success("Image selected successfully!");
  };

  const handleImageUpload = async () => {
    if (!selectedImage) {
      toast.error("Please select an image first.");
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("image", selectedImage);

      const result = await apiRequest("/customer/profile/image", {
        method: "PATCH",
        body: formData,
      });

      const { error: updateError } = await authClient.updateUser({
        image: result.data.image,
      });

      if (updateError) {
        throw new Error(
          updateError.message || "Could not save profile image."
        );
      }

      setPreview(result.data.image);
      setSelectedImage(null);

      toast.success("Profile image updated successfully!");
    } catch (err) {
      toast.error(err.message || "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Please enter your name.");
      return;
    }

    setLoading(true);

    try {
      const { error: updateError } = await authClient.updateUser({
        name: name.trim(),
        phone: phone.trim(),
      });

      if (updateError) {
        throw new Error(updateError.message || "Profile update failed.");
      }

      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/admin/dashboard"
          className="mb-6 inline-flex items-center gap-2 font-medium text-green-700 hover:text-green-900"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">
              Admin Profile
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              View and update your profile information.
            </p>
          </div>

          <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-green-100 text-green-700">
              {preview ? (
                <Image
                  src={preview}
                  alt="Profile"
                  width={96}
                  height={96}
                  unoptimized
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              ) : (
                <User size={40} />
              )}
            </div>

            <div className="text-center sm:text-left">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-green-600 px-4 py-2 font-medium text-green-700 hover:bg-green-50">
                <Upload size={17} />
                Choose Image
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              <p className="mt-2 text-xs text-gray-500">
                JPG, PNG or WebP. Maximum 5MB.
              </p>

              {selectedImage && (
                <button
                  type="button"
                  onClick={handleImageUpload}
                  disabled={uploading}
                  className="mt-3 block rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                >
                  {uploading ? "Uploading..." : "Upload Image"}
                </button>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                value={user.email || ""}
                readOnly
                className="w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-3 text-gray-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Role
              </label>
              <input
                type="text"
                value={user.role || "Admin"}
                readOnly
                className="w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-3 text-gray-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
            >
              <Save size={18} />
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
