import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6">
      <h1 className="text-8xl font-bold text-slate-900">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-semibold">
        Page Not Found
      </h2>

      <p className="mt-2 text-slate-500">
        The page you are looking for does not exist.
      </p>

      <Link
        href="/dashboard"
        className="mt-8 rounded-xl bg-black px-6 py-3 text-white"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}