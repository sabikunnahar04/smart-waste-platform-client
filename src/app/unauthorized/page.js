
import Link from "next/link";
import { ShieldAlert, Home, ArrowLeft } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAF7] px-4 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-100">
        <ShieldAlert size={40} className="text-amber-600" />
      </div>

      <h1 className="mt-6 text-5xl font-bold text-[#245C45]">
        403
      </h1>

      <h2 className="mt-3 text-2xl font-semibold text-gray-800">
        Access Denied
      </h2>

      <p className="mt-3 max-w-md text-gray-600">
        Sorry, you do not have permission to access this page.
        Please contact the administrator if you think this is a mistake.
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
