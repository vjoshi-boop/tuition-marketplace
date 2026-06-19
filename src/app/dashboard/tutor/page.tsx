import { auth } from "@/auth";
import { redirect } from "next/navigation";

import { connectDB } from "@/lib/db";

import { User } from "@/models/User";

import { Invitation } from "@/models/Invitation";

import TutorDashboard from "@/features/tutor-dashboard/TutorDashboard";

import { getTutorProfile } from "@/features/tutor-profile/queries/getTutorProfile";





export default async function TutorDashboardPage() {
  const session = await auth();

  if (!session) {
    return redirect("/login");
  }

  if (session.user.role !== "tutor") {
    return redirect("/dashboard");
  }

  await connectDB();

  const user = await User.findOne({
    email: session.user.email,
  });

  if (!user) {
    return redirect("/login");
  }

  const profile =
    await getTutorProfile(
      user._id.toString()
    );


     const invitations =
    await Invitation.find({
      tutorId: user._id,
    }).lean();



  return (
    <TutorDashboard
      profile={profile}
      invitationsCount={ invitations.length}
      documentsCount={0}
    />
  );
}