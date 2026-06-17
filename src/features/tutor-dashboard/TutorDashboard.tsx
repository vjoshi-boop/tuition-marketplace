import TutorStats from "./TutorStats";
import TutorProfileCard from "./TutorProfileCard";
import RecentInvitedCases from "./RecentInvitedCases";

type Props = {
  profile: {
    displayName: string;
  } | null;

  invitationsCount: number;
  documentsCount: number;
};

export default function TutorDashboard({
  profile,
  invitationsCount,
  documentsCount,
}: Props) {
  return (
    <main className="mx-auto max-w-7xl p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Tutor Dashboard
        </h1>

        <p className="mt-2 text-slate-500">
          Manage your profile and invited cases.
        </p>
      </div>

      <TutorStats
        invitationsCount={invitationsCount}
        documentsCount={documentsCount}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <TutorProfileCard profile={profile} />

        <RecentInvitedCases />
      </div>
    </main>
  );
}