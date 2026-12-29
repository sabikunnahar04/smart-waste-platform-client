
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAF7] px-4 text-center">
      <h1 className="text-8xl font-bold text-[#245C45]">404</h1>

      <h2 className="mt-4 text-2xl font-semibold text-gray-800">
        Page Not Found
      </h2>

      <p className="mt-3 max-w-md text-gray-600">
        Sorry, the page you are looking for does not exist or may have been
        moved.
      </p>

      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#245C45] px-6 py-3 font-medium text-white transition hover:bg-[#173F31]"
      >
        <Home size={18} />
        Back to Home
      </Link>
    </div>
  );
}
