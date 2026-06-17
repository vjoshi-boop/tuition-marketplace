import Link from "next/link";

export default function CaseCard({
  item,
}: {
  item: any;
}) {
  return (
    <Link
      href={`/dashboard/parent/cases/${item._id}`}
      className="rounded-xl border bg-white p-5 hover:border-black"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">
          {item.title}
        </h2>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm">
          {item.status}
        </span>
      </div>

      <div className="mt-3 text-sm text-slate-600">
        <p>
          Subject: {item.subject}
        </p>

        <p>
          Level: {item.level}
        </p>

        <p>
          Budget: ${item.budgetPerHour}/hr
        </p>
      </div>
    </Link>
  );
}