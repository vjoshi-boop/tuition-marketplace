"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { toast } from "sonner";

type Tutor = {
  _id: string;
  displayName: string;
  qualifications: string[];
  experiences: string[];
  isInvited: boolean;
};

type Props = {
  caseId: string;
  tutors: Tutor[];
};

export default function InvitedTutorsSection({
  caseId,
  tutors,
}: Props) {
  const router = useRouter();

  const [loadingTutorId, setLoadingTutorId] =
    useState<string | null>(null);

  async function handleInvite(
    tutorId: string
  ) {
    try {
      setLoadingTutorId(tutorId);

      const response = await fetch(
        `/api/cases/${caseId}/invite`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            tutorId,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        toast.error(
          data.message
        );

        return;
      }

      toast.success(
        "Invitation sent"
      );

      router.refresh();
    } catch {
      toast.error(
        "Failed to send invitation"
      );
    } finally {
      setLoadingTutorId(null);
    }
  }

  async function handleRevoke(
    tutorId: string
  ) {
    try {
      setLoadingTutorId(tutorId);

      const response = await fetch(
            `/api/cases/${caseId}/invite`,
            {
              method: "DELETE",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                tutorId,
              }),
            }
          );

      const data =
        await response.json();

      if (!response.ok) {
        toast.error(
          data.message
        );

        return;
      }

      toast.success(
        "Invitation revoked"
      );

      router.refresh();
    } catch {
      toast.error(
        "Failed to revoke invitation"
      );
    } finally {
      setLoadingTutorId(null);
    }
  }

  return (
    <section className="rounded-2xl border bg-white p-6">
      <h2 className="mb-6 text-xl font-semibold">
        Tutors
      </h2>

      <div className="space-y-4">
        {tutors.map((tutor) => (
          <div
            key={tutor._id}
            className="flex items-start justify-between rounded-xl border p-4"
          >
            <div>
              <h3 className="font-semibold">
                {tutor.displayName}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Qualification:
                {" "}
                {tutor.qualifications.join(
                  ", "
                )}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Experience:
                {" "}
                {tutor.experiences.join(
                  ", "
                )}
              </p>
            </div>

            {tutor.isInvited ? (
              <button
                onClick={() =>
                  handleRevoke(
                    tutor._id
                  )
                }
                disabled={
                  loadingTutorId ===
                  tutor._id
                }
                className="rounded-lg border border-red-300 px-4 py-2 text-red-600"
              >
                Revoke
              </button>
            ) : (
              <button
                onClick={() =>
                  handleInvite(
                    tutor._id
                  )
                }
                disabled={
                  loadingTutorId ===
                  tutor._id
                }
                className="rounded-lg bg-black px-4 py-2 text-white"
              >
                Invite
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}