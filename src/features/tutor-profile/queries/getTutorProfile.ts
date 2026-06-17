import { TutorProfile } from "@/models/TutorProfile";

export async function getTutorProfile(
  userId: string
) {
  return TutorProfile.findOne({
    userId,
  }).lean();
}