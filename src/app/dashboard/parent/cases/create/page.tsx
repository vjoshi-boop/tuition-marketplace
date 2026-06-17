import Link from "next/link";

import CreateCaseForm from "@/features/cases/components/CreateCaseForm";

export default function CreateCasePage() {
  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/parent"
        className="inline-flex text-sm text-slate-600"
      >
        ← Back To Dashboard
      </Link>

      <div>
        <h1 className="text-3xl font-bold">
          Create Case
        </h1>
      </div>

      <CreateCaseForm />
    </div>
  );
}