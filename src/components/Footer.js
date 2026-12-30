"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  if (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/operator")
  ) {
    return null;
  }

  return (
    <footer className="mt-auto bg-[#173F31] text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* About */}
          <div>
            <Link href="/" className="text-2xl font-bold">
              ♻ Smart Waste
            </Link>

            <p className="mt-4 text-sm leading-7 text-gray-300">
              Smart Waste Collection and Recycling Platform.
              Request waste pickup and contribute to a cleaner,
              greener and healthier environment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-green-300">Home</Link></li>
              <li><Link href="/about" className="hover:text-green-300">About Us</Link></li>
              <li><Link href="/services" className="hover:text-green-300">Services</Link></li>
              <li>
                <Link href="/waste-categories" className="hover:text-green-300">
                  Waste Categories
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Waste Categories
            </h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li>Plastic Waste</li>
              <li>Paper Waste</li>
              <li>Glass Waste</li>
              <li>Metal Waste</li>
              <li>Organic Waste</li>
              <li>
                <Link
                  href="/waste-categories"
                  className="font-medium text-green-300 hover:text-white"
                >
                  Explore All Categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact and Social Media */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Contact Us
            </h3>

            <p className="mb-3 text-sm text-gray-300">
              Have questions? Feel free to contact us.
            </p>

            <a
              href="mailto:sabikunnahar0506@gmail.com"
              className="break-all text-sm text-green-300 hover:text-white"
            >
              sabikunnahar0506@gmail.com
            </a>

            <h3 className="mb-4 mt-7 text-lg font-semibold">
              Follow Us
            </h3>

            <div className="flex flex-col gap-3 text-sm">
              <a
                href="https://www.linkedin.com/in/sabikun-noor/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-green-300"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/sabikunnahar04"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-green-300"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-10 border-t border-white/20 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-gray-300 sm:flex-row">
            <p>
              © 2026 Smart Waste. All rights reserved.
            </p>

            <div className="flex gap-5">
              <Link
                href="/privacy-policy"
                className="hover:text-green-300"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms"
                className="hover:text-green-300"
              >
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}