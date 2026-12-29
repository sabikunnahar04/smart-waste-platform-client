
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Recycle, Leaf } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { publicApiRequest } from "@/lib/api";

export default function WasteCategoriesPage() {
  const { data: session } = authClient.useSession();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);

  const requestLink = session
    ? "/dashboard/request-pickup"
    : "/login";

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const result = await publicApiRequest(
          "/admin/categories/active"
        );

        setCategories(result.data || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <main className="min-h-screen bg-[#f7faf3]">
      {/* Page Header */}
      <section className="bg-linear-to-br from-green-800 to-[#173f31] px-5 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <Recycle size={45} className="mx-auto text-green-300" />

          <p className="mt-5 font-semibold uppercase tracking-wider text-green-300">
            Explore Our Categories
          </p>

          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
            Waste Categories
          </h1>

          <p className="mt-5 leading-8 text-green-100">
            Discover the different types of waste we collect.
            Learn about responsible waste management and
            contribute to a cleaner environment.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          {loading ? (
            <p className="py-16 text-center text-gray-500">
              Loading categories...
            </p>
          ) : error ? (
            <p className="py-16 text-center text-red-600">
              {error}
            </p>
          ) : categories.length === 0 ? (
            <p className="py-16 text-center text-gray-500">
              No active waste categories available right now.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <div
                  key={category._id}
                  className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={600}
                    height={400}
                    className="h-56 w-full object-cover"
                  />

                  <div className="p-6">
                    <h2 className="text-xl font-bold text-[#173f31]">
                      {category.name}
                    </h2>

                    <p className="mt-3 min-h-12 leading-7 text-gray-600">
                      {category.description}
                    </p>

                    <p className="mt-4 font-semibold text-green-800">
                      ৳{category.pricePerKg} / kg
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3 border-t border-green-100 pt-5">
                      <button
                        onClick={() => setSelectedCategory(category)}
                        className="flex-1 rounded-xl border border-green-700 px-4 py-3 font-semibold text-green-800 transition hover:bg-green-50"
                      >
                        View Details
                      </button>

                      <Link
                        href={requestLink}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-center font-semibold text-white transition hover:bg-green-800"
                      >
                        Request Pickup
                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Category Details Modal */}
      {selectedCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6"
          onClick={() => setSelectedCategory(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 className="text-2xl font-bold text-[#173f31]">
              {selectedCategory.name}
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              {selectedCategory.description}
            </p>

            <div className="mt-5">
              <h3 className="font-bold text-[#173f31]">
                Examples
              </h3>

              <p className="mt-2 leading-7 text-gray-600">
                {Array.isArray(selectedCategory.examples)
                  ? selectedCategory.examples.join(", ")
                  : selectedCategory.examples || "No examples available."}
              </p>
            </div>

            <p className="mt-5 font-bold text-green-800">
              Price: ৳{selectedCategory.pricePerKg} / kg
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setSelectedCategory(null)}
                className="flex-1 rounded-xl border border-gray-300 px-4 py-3 font-semibold text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>

              <Link
                href={requestLink}
                className="flex-1 rounded-xl bg-green-700 px-4 py-3 text-center font-semibold text-white hover:bg-green-800"
              >
                Request Pickup
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Message */}
      <section className="bg-white px-5 py-14 text-center">
        <Leaf size={35} className="mx-auto text-green-700" />

        <h2 className="mt-4 text-2xl font-bold text-[#173f31]">
          Every Waste Has a Better Way
        </h2>

        <p className="mx-auto mt-3 max-w-2xl leading-7 text-gray-600">
          Proper waste separation and recycling help protect
          our environment and create a sustainable future.
        </p>
      </section>
    </main>
  );
}
