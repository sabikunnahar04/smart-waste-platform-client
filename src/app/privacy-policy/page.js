
import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F7FAF7] px-6 py-16">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm sm:p-12">
        <h1 className="mb-3 text-3xl font-bold text-[#173F31]">
          Privacy Policy
        </h1>

        <p className="mb-8 text-sm text-gray-500">
          Smart Waste Collection & Recycling Platform
        </p>

        <div className="space-y-7 text-gray-700">
          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              1. Introduction
            </h2>
            <p>
              Smart Waste is a waste collection and recycling platform
              designed to make waste management easier and more
              environmentally friendly. This Privacy Policy explains
              how information is used when you use our platform.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              2. Information We Collect
            </h2>
            <p>
              We may collect information such as your name, email
              address, phone number, profile information, pickup
              address, waste category details and pickup requests.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              3. How We Use Your Information
            </h2>
            <p>
              Your information is used to manage your account,
              process pickup requests, arrange waste collection,
              manage payments and provide platform services.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              4. Payments
            </h2>
            <p>
              Payments are processed through Stripe. Payment
              information is handled by the payment provider
              according to its policies.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              5. AI Chatbot
            </h2>
            <p>
              Our AI chatbot helps users understand waste categories,
              recycling methods and collection procedures. Please
              avoid sharing sensitive personal information in chatbot
              messages.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              6. Information Security
            </h2>
            <p>
              We take reasonable steps to protect user information
              and restrict unauthorized access.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              7. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy,
              contact us at:
            </p>
            <a
              href="mailto:sabikunnahar0506@gmail.com"
              className="mt-2 inline-block font-medium text-[#245C45] hover:underline"
            >
              sabikunnahar0506@gmail.com
            </a>
          </section>
        </div>

        <Link
          href="/"
          className="mt-10 inline-block font-semibold text-[#245C45] hover:underline"
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
