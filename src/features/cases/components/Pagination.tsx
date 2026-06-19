// molecules/Pagination.tsx

"use client";

import { useRouter } from "next/navigation";

type Props = {
    currentPage: number;
    totalPages: number;
};

export default function Pagination({
    currentPage,
    totalPages,
}: Props) {
    const router = useRouter();

    return (
        <div className="mt-6 flex items-center justify-center gap-3">
            <button
                disabled={currentPage === 1}
                onClick={() =>
                    router.push(
                        `?page=${currentPage - 1
                        }`, {
                        scroll: false,
                    }   )
                }
                className="rounded border px-4 py-2 disabled:opacity-50"
            >
                Previous
            </button>

            <span>
                {currentPage} / {totalPages}
            </span>

            <button
                disabled={
                    currentPage === totalPages
                }
                onClick={() =>
                    router.push(
                        `?page=${currentPage + 1
                        }`, {
                        scroll: false,
                    })
                }
                className="rounded border px-4 py-2 disabled:opacity-50"
            >
                Next
            </button>
        </div>
    );
}