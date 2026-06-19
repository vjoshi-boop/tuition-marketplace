import { auth } from "@/auth";

import {
  redirect,
  notFound,
} from "next/navigation";

import { connectDB } from "@/lib/db";

import { TuitionCase } from "@/models/TuitionCase";
import { TutorProfile } from "@/models/TutorProfile";
import { Invitation } from "@/models/Invitation";

import CaseDetails from "@/features/cases/components/CaseDetails";





type Props = {
  params: Promise<{
    caseId: string;
  }>;
  searchParams: Promise<{
    page?: string;
  }>;
};

export default async function CaseDetailsPage({
  params,
    searchParams,
}: Props) {
  const { caseId } =
    await params;

  const session =
    await auth();

  if (!session) {
    return redirect("/login");
  }

  if (
    session.user.role !==
    "parent"
  ) {
    return redirect("/dashboard");
  }

  await connectDB();

  const tuitionCase =
    await TuitionCase.findById(
      caseId
    ).lean();

  if (!tuitionCase) {
    notFound();
  }



  const page =
    Number(
      (await searchParams).page
    ) || 1;

  const limit = 2;

  const skip =
    (page - 1) * limit;

    const totalTutors =
  await TutorProfile.countDocuments();

const tutorProfiles =
  await TutorProfile.find()
    .skip(skip)
    .limit(limit)
    .lean();


const totalPages =
  Math.ceil(
    totalTutors / limit
  );


  const invitations =
    await Invitation.find({
      caseId,
    }).lean();

  const invitedTutorIds =
    new Set(
      invitations.map(
        (invitation) =>
          invitation.tutorId.toString()
      )
    );

  const tutorsWithStatus =
    tutorProfiles.map(
      (tutor) => ({
        _id:
          tutor.userId.toString(),

        displayName:
          tutor.displayName,

        qualifications:
          tutor.qualifications,

        experiences:
          tutor.experiences,

        isInvited:
          invitedTutorIds.has(
            tutor.userId.toString()
          ),
      })
    );

  return (
 

    <>

{/* 
   <CaseDetails
      tuitionCase={JSON.parse(
        JSON.stringify(
          tuitionCase
        )
      )}
      tutors={tutorsWithStatus}
    /> */}


    
    <CaseDetails
  tuitionCase={JSON.parse(
    JSON.stringify(tuitionCase)
  )}
  tutors={tutorsWithStatus}
  currentPage={page}
  totalPages={totalPages}
/>
    
    </>
  );
}