
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api";
import { User, ArrowLeft, Save, Upload } from "lucide-react";

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <div className="p-8 text-center">Loading profile...</div>;
  }

  if (!session?.user) {
    return (
      <div className="p-8 text-center">
        <p>Please login to view your profile.</p>
        <Link href="/login" className="text-green-700 underline">
          Login
        </Link>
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
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG and WebP images are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    setError("");
    setMessage("");
    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
  };

 
const handleImageUpload = async () => {
  if (!selectedImage) {
    setError("Please select an image first.");
    return;
  }

  setUploading(true);
  setError("");
  setMessage("");

  try {
    const formData = new FormData();
    formData.append("image", selectedImage);

    const result = await apiRequest("/customer/profile/image", {
      method: "PATCH",
      body: formData,
    });

    const { error } = await authClient.updateUser({
      image: result.data.image,
    });

    if (error) {
      throw new Error(error.message || "Could not save profile image.");
    }

    setMessage("Profile image updated successfully!");
    setSelectedImage(null);
    window.location.reload();

  } catch (err) {
    setError(err.message || "Image upload failed.");
  } finally {
    setUploading(false);
  }
};


  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.updateUser({
        name: name.trim(),
        phone: phone.trim(),
      });

      if (error) {
        setError(error.message || "Profile update failed.");
      } else {
        setMessage("Profile updated successfully!");
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-2xl">

        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-green-700"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="rounded-xl bg-white p-6 shadow-md sm:p-8">

          <h1 className="mb-6 text-2xl font-bold text-gray-800">
            My Profile
          </h1>

          <div className="mb-6 flex items-center gap-4">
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

            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                {user.name}
              </h2>
              <p className="text-sm text-gray-500">
                {user.role || "Customer"}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <label className="mb-2 block font-medium text-gray-700">
              Profile Image
            </label>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className="w-full rounded-lg border p-3 text-sm"
            />

            <p className="mt-2 text-xs text-gray-500">
              JPG, PNG or WebP. Maximum size 5 MB.
            </p>

            <button
              type="button"
              onClick={handleImageUpload}
              disabled={!selectedImage || uploading}
              className="mt-3 flex items-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
            >
              <Upload size={18} />
              {uploading ? "Uploading..." : "Upload Image"}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block font-medium text-gray-700">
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
              <label className="mb-2 block font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                value={user.email || ""}
                readOnly
                className="w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Role
              </label>
              <input
                type="text"
                value={user.role || "Customer"}
                readOnly
                className="w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-3"
              />
            </div>

            {message && (
              <p className="text-sm text-green-600">{message}</p>
            )}

            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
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
