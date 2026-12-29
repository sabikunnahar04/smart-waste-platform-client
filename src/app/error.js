
"use client";

import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function Error({ reset }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAF7] px-4 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
        <AlertTriangle size={40} className="text-red-600" />
      </div>

      <h1 className="mt-6 text-3xl font-bold text-gray-800">
        Something Went Wrong!
      </h1>

      <p className="mt-3 max-w-md text-gray-600">
        Sorry, something unexpected happened. Please try again.
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          onClick={() => reset()}
          className="inline-flex items-center gap-2 rounded-lg bg-[#245C45] px-6 py-3 font-medium text-white transition hover:bg-[#173F31]"
        >
          <RefreshCw size={18} />
          Try Again
        </button>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
        >
          <Home size={18} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
