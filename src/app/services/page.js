
"use client";

import Link from "next/link";
import {
  Recycle,
  ArrowRight,
  Truck,
  CalendarDays,
  Sprout,
  Leaf,
} from "lucide-react";

const services = [
  {
    title: "Door-to-Door Waste Collection",
    description:
      "Get waste collected directly from your home or business. Submit a pickup request and our assigned operator will collect your waste.",
    icon: Truck,
  },
  {
    title: "Scheduled Waste Pickup",
    description:
      "Choose your preferred pickup date and time. Our team will schedule the collection and keep you informed about the process.",
    icon: CalendarDays,
  },
  {
    title: "Waste Sorting and Recycling",
    description:
      "Collected waste is sorted into recyclable and non-recyclable materials to support responsible recycling and waste management.",
    icon: Recycle,
  },
  {
    title: "Eco-Friendly Waste Management",
    description:
      "We encourage responsible waste disposal and recycling practices to reduce pollution and keep our environment clean.",
    icon: Sprout,
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#F7FAF7]">
      {/* Hero */}
      <section className="bg-[#173F31] px-5 py-20 text-center text-white">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-green-300">
          Our Services
        </p>

        <h1 className="mx-auto max-w-3xl text-3xl font-bold sm:text-5xl">
          Smart Waste Management Services
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-green-100">
          We make waste collection and recycling easier through
          reliable, convenient, and environmentally responsible services.
        </p>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-[#173F31]">
            What We Offer
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Discover how our waste management services help you
            maintain a cleaner and greener environment.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50">
                  <Icon className="h-8 w-8 text-green-700" />
                </div>

                <h3 className="text-xl font-bold text-[#173F31]">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-32 text-sm leading-7 text-gray-600">
                  {service.description}
                </p>

                <Link
                  href="/dashboard/requests/create"
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-green-700 transition hover:text-green-900"
                >
                  Request Pickup
                  <ArrowRight size={17} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom section */}
      <section className="bg-green-50 px-5 py-14 text-center">
        <div className="mx-auto max-w-2xl">
          <Leaf className="mx-auto mb-4 h-10 w-10 text-green-700" />

          <h2 className="text-2xl font-bold text-[#173F31]">
            Together for a Greener Future
          </h2>

          <p className="mt-3 text-gray-600">
            Start managing your waste responsibly. Submit a pickup
            request and let our team handle the collection.
          </p>

        </div>
      </section>
    </main>
  );
}
