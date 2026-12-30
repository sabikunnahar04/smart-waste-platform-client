import Link from "next/link";
import {
  Recycle,
  Leaf,
  Truck,
  Users,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Recycle,
    title: "Waste Recycling",
    description:
      "We encourage responsible waste sorting and recycling to reduce environmental pollution.",
  },
  {
    icon: Truck,
    title: "Easy Waste Collection",
    description:
      "Customers can request waste pickup and track the collection process through the platform.",
  },
  {
    icon: Leaf,
    title: "Environmental Awareness",
    description:
      "We provide useful information to help people understand recycling and sustainable waste management.",
  },
  {
    icon: Users,
    title: "Community Participation",
    description:
      "We aim to make waste management easier through cooperation between customers, operators and administrators.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#F7FAF7]">
      {/* Hero */}
      <section className="bg-[#173F31] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 font-semibold uppercase tracking-widest text-green-300">
            About Smart Waste
          </p>

          <h1 className="text-3xl font-bold sm:text-5xl">
            Building a Cleaner and Greener Future
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-200">
            Smart Waste is a waste collection and recycling platform
            designed to make waste management easier, more organized
            and environmentally responsible.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2">
        <div>
          <p className="mb-3 font-semibold text-[#245C45]">
            WHO WE ARE
          </p>

          <h2 className="text-3xl font-bold text-[#173F31]">
            Making Waste Management Smarter
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            Managing waste properly is important for a healthy
            environment. Smart Waste provides a digital platform
            where customers can request waste collection, operators
            can manage collections, and administrators can coordinate
            the overall process.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Our goal is to encourage proper waste separation,
            responsible recycling and greater environmental awareness.
          </p>

          <Link
            href="/services"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#245C45] px-6 py-3 font-semibold text-white transition hover:bg-[#173F31]"
          >
            Explore Our Services
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="flex min-h-72 items-center justify-center rounded-3xl bg-[#E3EFE5] p-10">
          <div className="text-center">
            <Recycle className="mx-auto h-24 w-24 text-[#245C45]" />
            <h3 className="mt-5 text-2xl font-bold text-[#173F31]">
              Reduce. Reuse. Recycle.
            </h3>
            <p className="mt-3 text-gray-600">
              Small responsible actions can help create a cleaner environment.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-semibold text-[#245C45]">
              WHAT WE DO
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#173F31]">
              Our Focus
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Smart Waste brings important waste management activities
              together in one convenient platform.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-green-100 bg-[#F7FAF7] p-7 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E3EFE5]">
                    <Icon className="h-7 w-7 text-[#245C45]" />
                  </div>

                  <h3 className="text-lg font-bold text-[#173F31]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <Leaf className="mx-auto h-12 w-12 text-[#245C45]" />

          <h2 className="mt-5 text-3xl font-bold text-[#173F31]">
            Our Mission
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Our mission is to support responsible waste collection,
            promote recycling practices and make environmental
            awareness a part of everyday life.
          </p>
        </div>
      </section>
    </main>
  );
}