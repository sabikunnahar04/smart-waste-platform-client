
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
  ShieldCheck,
  Clock,
  HeartHandshake,
  ClipboardList,
  CalendarCheck,
  CreditCard,
  Droplets,
  Earth,
  CheckCircle,
  Users,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { publicApiRequest } from "@/lib/api";
import Image from "next/image";
import { motion } from "framer-motion";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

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

  const benefits = [
    {
      icon: Truck,
      title: "Easy Pickup Requests",
      description:
        "Submit your waste collection request easily from your home.",
    },
    {
      icon: Clock,
      title: "Scheduled Collection",
      description:
        "Choose your preferred collection date and time.",
    },
    {
      icon: ShieldCheck,
      title: "Reliable Service",
      description:
        "Track your requests and stay updated throughout the process.",
    },
    {
      icon: HeartHandshake,
      title: "Responsible Recycling",
      description:
        "Support proper waste sorting and a cleaner environment.",
    },
  ];

  const steps = [
    {
      icon: ClipboardList,
      number: "01",
      title: "Submit a Request",
      description:
        "Choose your waste categories, estimated weight, and pickup details.",
    },
    {
      icon: CalendarCheck,
      number: "02",
      title: "Get Confirmation",
      description:
        "Our admin reviews your request and assigns a collection operator.",
    },
    {
      icon: Truck,
      number: "03",
      title: "Waste Collection",
      description:
        "The assigned operator schedules and collects your waste.",
    },
    {
      icon: CreditCard,
      number: "04",
      title: "Complete Payment",
      description:
        "Pay the final collection fee securely after your waste is weighed.",
    },
    {
      icon: Recycle,
      number: "05",
      title: "Recycle Responsibly",
      description:
        "Collected waste is sorted and processed for responsible recycling.",
    },
  ];

  const awarenessItems = [
    {
      icon: Recycle,
      title: "Separate Your Waste",
      description:
        "Keep plastic, paper, glass, and metal separate to make recycling easier.",
    },
    {
      icon: Leaf,
      title: "Reduce Waste",
      description:
        "Avoid unnecessary packaging and choose reusable products whenever possible.",
    },
    {
      icon: Sprout,
      title: "Reuse and Recycle",
      description:
        "Give reusable materials a second life and recycle suitable waste responsibly.",
    },
  ];

  return (
    <main className="flex-1 overflow-hidden bg-[#f7faf3]">
      {/* Hero Section */}
      <section className="relative">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <motion.div
            className="relative z-10"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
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
          </motion.div>

          {/* Hero Illustration */}
          <motion.div
            className="relative mx-auto flex w-full max-w-lg items-center justify-center"
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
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

              <div className="relative flex h-56 w-48 flex-col items-center justify-center rounded-b-[2.5rem] rounded-t-2xl border-4 border-green-800 bg-linear-to-br from-green-500 to-green-700 shadow-2xl">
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
          </motion.div>
        </div>
      </section>

      {/* Active Waste Categories */}
      <section className="bg-white px-5 py-20 md:px-8">
        <motion.div
          className="mx-auto max-w-7xl"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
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
            <motion.div
              className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.12 },
                },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
             {categories.slice(0, 6).map((category) => (
                <motion.div
                  key={category._id}
                  variants={cardReveal}
                  whileHover={{ y: -7 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden rounded-2xl border border-green-100 bg-[#f7faf3] shadow-sm hover:shadow-lg"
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
                </motion.div>
              ))}
            </motion.div>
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
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-20 md:px-8">
        <motion.div
          className="mx-auto max-w-7xl"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="mb-14 text-center">
            <p className="mb-3 font-semibold uppercase tracking-wider text-green-700">
              Why Choose Us
            </p>

            <h2 className="text-3xl font-bold text-[#173f31] sm:text-4xl">
              Making Waste Management Easier
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              We make responsible waste collection and recycling
              simple, reliable, and accessible for everyone.
            </p>
          </div>

          <motion.div
            className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.12 },
              },
            }}
          >
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={cardReveal}
                  whileHover={{ y: -7 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl border border-green-100 bg-white p-7 text-center shadow-sm hover:shadow-lg"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                    <Icon size={30} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-[#173f31]">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="bg-white px-5 py-20 md:px-8">
        <motion.div
          className="mx-auto max-w-7xl"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="mb-14 text-center">
            <p className="mb-3 font-semibold uppercase tracking-wider text-green-700">
              Simple Process
            </p>

            <h2 className="text-3xl font-bold text-[#173f31] sm:text-4xl">
              How It Works
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Managing your waste responsibly is easy.
              Follow these simple steps.
            </p>
          </div>

          <motion.div
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.12 },
              },
            }}
          >
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={cardReveal}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="relative rounded-2xl border border-green-100 bg-[#f7faf3] p-6 text-center"
                >
                  <span className="text-sm font-bold tracking-widest text-green-700">
                    STEP {step.number}
                  </span>

                  <div className="mx-auto mt-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                    <Icon size={30} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#173f31]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Recycling Awareness */}
      <section className="px-5 py-20 md:px-8">
        <motion.div
          className="mx-auto max-w-7xl"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="mb-14 text-center">
            <p className="mb-3 font-semibold uppercase tracking-wider text-green-700">
              Recycling Awareness
            </p>

            <h2 className="text-3xl font-bold text-[#173f31] sm:text-4xl">
              Small Actions, Big Environmental Impact
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Every responsible choice helps reduce pollution
              and protect our natural resources.
            </p>
          </div>

          <motion.div
            className="grid gap-7 md:grid-cols-3"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.12 },
              },
            }}
          >
            {awarenessItems.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={cardReveal}
                  whileHover={{ y: -7 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl border border-green-100 bg-white p-8 shadow-sm hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#173f31]">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Our Environmental Impact */}
      <section className="bg-[#173f31] px-5 py-20 text-white md:px-8">
        <motion.div
          className="mx-auto max-w-7xl"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="mb-14 text-center">
            <p className="mb-3 font-semibold uppercase tracking-wider text-green-300">
              Our Shared Responsibility
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              Building a Greener Bangladesh Together
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-green-100">
              A cleaner environment begins with responsible
              waste management and everyday sustainable habits.
            </p>
          </div>

          <motion.div
            className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.12 },
              },
            }}
          >
            <motion.div
              variants={cardReveal}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-green-700 bg-green-800/50 p-7 text-center"
            >
              <Earth size={36} className="mx-auto text-green-300" />
              <h3 className="mt-5 text-lg font-bold">
                Cleaner Communities
              </h3>
              <p className="mt-3 text-sm leading-6 text-green-100">
                Encourage cleaner neighborhoods through organized collection.
              </p>
            </motion.div>

            <motion.div
              variants={cardReveal}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-green-700 bg-green-800/50 p-7 text-center"
            >
              <Recycle size={36} className="mx-auto text-green-300" />
              <h3 className="mt-5 text-lg font-bold">
                Less Landfill Waste
              </h3>
              <p className="mt-3 text-sm leading-6 text-green-100">
                Promote recycling and reduce unnecessary waste disposal.
              </p>
            </motion.div>

            <motion.div
              variants={cardReveal}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-green-700 bg-green-800/50 p-7 text-center"
            >
              <Droplets size={36} className="mx-auto text-green-300" />
              <h3 className="mt-5 text-lg font-bold">
                Protect Natural Resources
              </h3>
              <p className="mt-3 text-sm leading-6 text-green-100">
                Support practices that help protect water, soil, and nature.
              </p>
            </motion.div>

            <motion.div
              variants={cardReveal}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-green-700 bg-green-800/50 p-7 text-center"
            >
              <Users size={36} className="mx-auto text-green-300" />
              <h3 className="mt-5 text-lg font-bold">
                Community Participation
              </h3>
              <p className="mt-3 text-sm leading-6 text-green-100">
                Inspire everyone to take part in responsible waste management.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Be Part of the Change */}
      <section className="px-5 py-20 md:px-8">
        <motion.div
          className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-linear-to-br from-green-700 to-[#173f31] px-7 py-14 text-center shadow-xl sm:px-12 sm:py-16"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3 }}
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-green-100">
            <HeartHandshake size={34} />
          </div>

          <p className="mt-6 font-semibold uppercase tracking-wider text-green-200">
            Be Part of the Change
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            Join Our Mission for a Cleaner Bangladesh
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-green-100">
            Start managing your waste responsibly. Support
            recycling and become part of a community working
            towards a greener tomorrow. Every small action
            makes a difference.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3">
              <CheckCircle size={18} />
              Make Responsible Choices
            </span>

            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3">
              <Leaf size={18} />
              Support Recycling
            </span>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
