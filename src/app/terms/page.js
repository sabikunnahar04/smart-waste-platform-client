
import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F7FAF7] px-6 py-16">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm sm:p-12">
        <h1 className="mb-3 text-3xl font-bold text-[#173F31]">
          Terms & Conditions
        </h1>

        <p className="mb-8 text-sm text-gray-500">
          Smart Waste Collection & Recycling Platform
        </p>

        <div className="space-y-7 text-gray-700">
          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using Smart Waste, you agree to follow
              these Terms & Conditions. If you do not agree, please
              do not use the platform.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              2. User Accounts
            </h2>
            <p>
              Users must provide accurate information when creating
              an account and are responsible for keeping their
              account credentials secure.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              3. Pickup Requests
            </h2>
            <p>
              Customers must provide accurate pickup addresses,
              waste category information, estimated weights and
              preferred collection details when submitting requests.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              4. Collection and Charges
            </h2>
            <p>
              Estimated charges are based on the information
              provided during a pickup request. Final charges
              are calculated using the actual collected waste
              weight and the applicable saved category prices.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              5. Payments
            </h2>
            <p>
              Customers must complete the required payment
              through the available payment gateway after
              collection and final fee calculation.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              6. User Responsibilities
            </h2>
            <p>
              Users must provide truthful information, use the
              platform responsibly and avoid activities that
              disrupt or misuse the service.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              7. Platform Services
            </h2>
            <p>
              Smart Waste provides tools for waste pickup
              management, collection tracking, payment processing
              and recycling information. Service availability
              may depend on active collection areas.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#245C45]">
              8. Contact Us
            </h2>
            <p>
              For questions about these Terms & Conditions,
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
