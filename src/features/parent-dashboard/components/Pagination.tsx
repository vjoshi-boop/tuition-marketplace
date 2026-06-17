import Link from "next/link";

type Props = {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  title?: string;
  subject?: string;
  level?: string;
};

export default function Pagination({
  currentPage,
  totalItems,
  pageSize,
  title,
  subject,
  level,
}: Props) {
  const totalPages = Math.ceil(
    totalItems / pageSize
  );

  if (totalPages <= 1) {
    return null;
  }

  const buildUrl = (page: number) => {
    const params =
      new URLSearchParams();

    params.set(
      "page",
      page.toString()
    );

    if (title)
      params.set("title", title);

    if (subject)
      params.set(
        "subject",
        subject
      );

    if (level)
      params.set("level", level);

    return `?${params.toString()}`;
  };

  return (
    <div className="flex justify-center gap-2">
      <Link
        href={buildUrl(
          currentPage - 1
        )}
        className={`rounded-lg border px-4 py-2 ${
          currentPage === 1
            ? "pointer-events-none opacity-50"
            : ""
        }`}
      >
        Previous
      </Link>

      {Array.from(
        { length: totalPages },
        (_, i) => i + 1
      ).map((page) => (
        <Link
          key={page}
          href={buildUrl(page)}
          className={`rounded-lg border px-4 py-2 ${
            page === currentPage
              ? "bg-black text-white"
              : ""
          }`}
        >
          {page}
        </Link>
      ))}

      <Link
        href={buildUrl(
          currentPage + 1
        )}
        className={`rounded-lg border px-4 py-2 ${
          currentPage === totalPages
            ? "pointer-events-none opacity-50"
            : ""
        }`}
      >
        Next
      </Link>
    </div>
  );
}