import Link from "next/link";

import CaseFilters from "./components/CaseFilters";
import CaseList from "./components/CaseList";
import Pagination from "./components/Pagination";

type Props = {
  cases: any[];
  page: number;
  totalCases: number;
  limit: number;
  title: string;
  subject: string;
  level: string;
};

export default function ParentDashboard({
  cases,
  page,
  totalCases,
  limit,
  title,
  subject,
  level,
}: Props) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Parent Dashboard
          </h1>

          <p className="text-slate-500">
            Manage your tuition cases
          </p>
        </div>

        <Link
          href="/dashboard/parent/cases/create"
          className="rounded-xl bg-black px-5 py-3 text-white"
        >
          Create Case
        </Link>
      </div>

      <CaseFilters />

      <CaseList cases={cases} />

      <Pagination
        currentPage={page}
        totalItems={totalCases}
        pageSize={limit}

        title={title}
        subject={subject}
        level={level}

      />
    </div>
  );
}