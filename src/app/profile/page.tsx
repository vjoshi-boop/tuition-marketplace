import { auth } from "@/auth";
import { redirect } from "next/navigation";

import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { TutorProfile } from "@/models/TutorProfile";

import Link from "next/link";

import TutorProfileForm from "@/features/tutor-profile/TutorProfileForm";



export default async function ProfilePage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  if (session.user.role !== "tutor") {
    redirect("/dashboard");
  }

  await connectDB();

  const user = await User.findOne({
    email: session.user.email,
  });

  if (!user) {
    redirect("/login");
  }

  const profile =
    await TutorProfile.findOne({
      userId: user._id,
    }).lean();

  const initialData = profile
    ? {
        displayName: profile.displayName,
        qualifications:
          profile.qualifications,
        experiences:
          profile.experiences,
      }
    : null;

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Tutor Profile
          </h1>

          <p className="mt-2 text-slate-500">
            Create or update your tutor
            profile.
          </p>
        </div>

        <Link
          href="/dashboard/tutor"
          className="rounded-lg border px-4 py-2"
        >
          Back To Dashboard
        </Link>
      </div>

      <TutorProfileForm
        initialData={initialData}
      />


    




      
    </main>
  );
}