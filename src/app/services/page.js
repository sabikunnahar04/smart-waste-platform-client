
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Recycle,
  ArrowRight,
  Leaf,
  Truck,
  Sprout,
  Loader2,
} from "lucide-react";
import { publicApiRequest } from "@/lib/api";

const serviceIcons = [Recycle, Leaf, Truck, Sprout];

export default function ServicesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await publicApiRequest(
          "/admin/categories/active"
        );

        setCategories(
          Array.isArray(response)
            ? response
            : response?.data || []
        );
      } catch (error) {
        console.error("Failed to load services:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <main className="min-h-screen bg-[#F7FAF7]">
      {/* Hero */}
      <section className="bg-[#173F31] px-5 py-20 text-center text-white">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-green-300">
          Our Services
        </p>

        <h1 className="mx-auto max-w-3xl text-3xl font-bold sm:text-5xl">
          Smart Waste Collection Services
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-green-100">
          Make waste management easier with our reliable pickup,
          collection and recycling services.
        </p>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-[#173F31]">
            What We Offer
          </h2>
          <p className="mt-3 text-gray-600">
            Explore our available waste collection categories.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-green-700" />
          </div>
        ) : categories.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-gray-600">
              No services are available right now.
            </p>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => {
              const Icon =
                serviceIcons[index % serviceIcons.length];

              return (
                <div
                  key={category._id}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  {category.image ? (
                    <div className="relative h-52 w-full">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  ) : (
                    <div className="flex h-52 items-center justify-center bg-green-50">
                      <Icon className="h-16 w-16 text-green-700" />
                    </div>
                  )}

                  <div className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50">
                      <Icon className="h-6 w-6 text-green-700" />
                    </div>

                    <h3 className="text-xl font-bold text-[#173F31]">
                      {category.name}
                    </h3>

                    <p className="mt-3 min-h-16 text-sm leading-6 text-gray-600">
                      {category.description ||
                        `Responsible collection and recycling of ${category.name.toLowerCase()}.`}
                    </p>

                    <p className="mt-4 font-semibold text-green-800">
                      ৳{category.pricePerKg} / kg
                    </p>

                    <Link
                      href="/dashboard/requests/create"
                      className="mt-5 inline-flex items-center gap-2 font-semibold text-green-700 transition hover:text-green-900"
                    >
                      Request Pickup
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Bottom section */}
      <section className="bg-green-50 px-5 py-14 text-center">
        <h2 className="text-2xl font-bold text-[#173F31]">
          Keep Your Environment Clean
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Start managing your waste responsibly. Submit a pickup
          request and let our team handle the collection.
        </p>
      </section>
    </main>
  );
}
