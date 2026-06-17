import Link from "next/link";

type Props = {
  profile: {
    displayName: string;
  } | null;
};

export default function TutorProfileCard({
  profile,
}: Props) {
  return (
    <div className="rounded-2xl border bg-white p-6">
      <h2 className="text-xl font-semibold">
        Profile
      </h2>

      {!profile ? (
        <div className="mt-4">
          <p className="text-slate-500">
            You haven't created your tutor
            profile yet.
          </p>

          <Link
            href="/profile"
            className="mt-4 inline-flex rounded-lg bg-black px-4 py-2 text-white"
          >
            Create Profile
          </Link>
        </div>
      ) : (
        <div className="mt-4">
          <p className="font-medium">
            {profile.displayName}
          </p>

          <Link
            href="/profile"
            className="mt-4 inline-flex rounded-lg border px-4 py-2"
          >
            Edit Profile
          </Link>
        </div>
      )}
    </div>
  );
}