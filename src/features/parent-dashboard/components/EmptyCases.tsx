import Link from "next/link";

export default function EmptyCases() {
  return (
    <div className="rounded-2xl border bg-white p-10 text-center">
      <h2 className="text-xl font-semibold">
        No Cases Found
      </h2>

      <p className="mt-2 text-slate-500">
        Create your first tuition case.
      </p>

      <Link
        href="/dashboard/parent/cases/create"
        className="mt-6 inline-block rounded-xl bg-black px-5 py-3 text-white"
      >
        Create Case
      </Link>
    </div>
  );
}