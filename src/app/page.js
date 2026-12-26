
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Recycle,
  Leaf,
  Globe2,
  ArrowRight,
  Truck,
  Sprout,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { publicApiRequest } from "@/lib/api";
import Image from "next/image";

export default function Home() {
  const { data: session } = authClient.useSession();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    <main className="flex-1 overflow-hidden bg-[#f7faf3]">
      {/* Hero Section */}
      <section className="relative">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              <Leaf size={17} />
              Cleaner City, Greener Tomorrow
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#173f31] sm:text-5xl lg:text-6xl">
              Smart Waste Management for a{" "}
              <span className="text-green-600">
                Better Tomorrow
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              Request waste collection, support recycling,
              and help build a cleaner, greener Bangladesh.
              Together, we can make our environment healthier
              and more sustainable.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href={requestLink}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-4 font-semibold text-white shadow-lg shadow-green-700/20 transition hover:-translate-y-1 hover:bg-green-800"
              >
                <Truck size={20} />
                Request Waste Pickup
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-green-700 px-6 py-4 font-semibold text-green-800 transition hover:bg-green-50"
              >
                Explore Services
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-medium text-gray-600">
              <div className="flex items-center gap-2">
                <Recycle className="text-green-700" size={20} />
                Responsible Recycling
              </div>

              <div className="flex items-center gap-2">
                <Sprout className="text-green-700" size={20} />
                Cleaner Environment
              </div>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-green-200/60 blur-3xl sm:h-96 sm:w-96" />

            <div className="relative flex aspect-square w-full items-center justify-center rounded-[3rem] border border-green-100 bg-linear-to-br from-green-100 via-[#e6f3d9] to-[#c5e5b5] shadow-xl">
              <div className="absolute left-10 top-10 rounded-2xl bg-white p-4 shadow-lg">
                <Leaf size={35} className="text-green-600" />
              </div>

              <div className="absolute right-10 top-14 rounded-full bg-white p-4 shadow-lg">
                <Globe2 size={38} className="text-green-700" />
              </div>

              <div className="absolute bottom-12 left-10 rounded-full bg-white p-4 shadow-lg">
                <Sprout size={35} className="text-green-600" />
              </div>

              <div className="absolute bottom-10 right-10 rounded-2xl bg-white p-4 shadow-lg">
                <Recycle size={35} className="text-green-700" />
              </div>

              <div className="relative flex h-56 w-48 flex-col items-center justify-center rounded-b-[2.5rem] rounded-t-2xl border-4 border-green-800 bg-linear-to-br from-green-500 to-green-700 shadow-2xl sm:h-64 sm:w-56">
                <div className="absolute -top-5 h-8 w-[110%] rounded-xl border-4 border-green-800 bg-green-600" />

                <Recycle
                  size={112}
                  strokeWidth={1.8}
                  className="text-white"
                />

                <p className="mt-3 text-lg font-bold tracking-widest text-white">
                  RECYCLE
                </p>
              </div>

              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-green-800 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg">
                Keep Our Earth Clean
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Waste Categories */}
      <section className="bg-white px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 font-semibold uppercase tracking-wider text-green-700">
              What We Collect
            </p>

            <h2 className="text-3xl font-bold text-[#173f31] sm:text-4xl">
              Our Waste Categories
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Explore the types of waste we collect and
              help us build a cleaner environment through
              responsible waste management.
            </p>
          </div>

          {loading ? (
            <p className="py-10 text-center text-gray-500">
              Loading categories...
            </p>
          ) : error ? (
            <p className="py-10 text-center text-red-600">
              {error}
            </p>
          ) : categories.length === 0 ? (
            <p className="py-10 text-center text-gray-500">
              No active categories available right now.
            </p>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <div
                  key={category._id}
                  className="overflow-hidden rounded-2xl border border-green-100 bg-[#f7faf3] shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <Image
  src={category.image}
  alt={category.name}
  width={600}
  height={400}
  className="h-52 w-full object-cover"
/>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#173f31]">
                      {category.name}
                    </h3>

                    <p className="mt-3 min-h-12 leading-6 text-gray-600">
                      {category.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-green-100 pt-4">
                      <p className="font-semibold text-green-800">
                        ৳{category.pricePerKg} / kg
                      </p>

                      <Link
                        href={requestLink}
                        className="inline-flex items-center gap-1 font-semibold text-green-700 hover:text-green-900"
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

          <div className="mt-12 text-center">
            <Link
              href="/waste-categories"
              className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-7 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              Explore All Categories
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
