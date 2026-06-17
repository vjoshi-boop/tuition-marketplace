import Link from "next/link";

import { auth } from "@/auth";

import { Invitation } from "@/models/Invitation";

export default async function RecentInvitedCases() {
  const session = await auth();

  const invitations =
    await Invitation.find({
      tutorId: session?.user.id,
    })
      .populate({
        path: "caseId",
        select:
          "title subject level status",
      })
      .populate({
        path: "invitedBy",
        select: "email",
      })
      .lean();

  return (
    <div className="rounded-2xl border bg-white p-6">
      <h2 className="text-xl font-semibold">
        Recent Invited Cases
      </h2>

      {invitations.length === 0 ? (
        <div className="mt-4">
          <p className="text-slate-500">
            No invitations yet.
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {invitations.map(
            (invitation: any) => (
              <Link
                key={
                  invitation._id.toString()
                }
                href={`/dashboard/tutor/cases/${invitation.caseId._id}`}
                className="block rounded-xl border p-4 transition hover:bg-slate-50"
              >
                <h3 className="font-semibold">
                  {
                    invitation.caseId
                      .title
                  }
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Subject:
                  {" "}
                  {
                    invitation.caseId
                      .subject
                  }
                </p>

                <p className="text-sm text-slate-500">
                  Level:
                  {" "}
                  {
                    invitation.caseId
                      .level
                  }
                </p>

                <p className="text-sm text-slate-500">
                  Invited By:
                  {" "}
                  {
                    invitation
                      .invitedBy
                      .email
                  }
                </p>
              </Link>
            )
          )}
        </div>
      )}
    </div>
  );
}