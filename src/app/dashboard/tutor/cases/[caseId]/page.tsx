import { auth } from "@/auth";

import { redirect, notFound } from "next/navigation";

import { connectDB } from "@/lib/db";

import { Invitation } from "@/models/Invitation";
import { TuitionCase } from "@/models/TuitionCase";

import TutorCaseDetails from "@/features/cases/components/TutorCaseDetails";

import mongoose from "mongoose";

type Props = {
  params: Promise<{
    caseId: string;
  }>;
};

export default async function TutorCasePage({
  params,
}: Props) {
  const { caseId } =
    await params;

  const session = await auth();

  if (!session) {
    return redirect("/login");
  }

  if (
    session.user.role !== "tutor"
  ) {
    return redirect("/dashboard");
  }

  await connectDB();

  const invitation =
    await Invitation.findOne({
      caseId,
      tutorId:  new mongoose.Types.ObjectId(
        session.user.id
      ),
    });

  if (!invitation) {
    notFound();
  }

  const tuitionCase =
    await TuitionCase.findById(
      caseId
    ).lean();

  if (!tuitionCase) {
    notFound();
  }

  return (
    <TutorCaseDetails
      tuitionCase={JSON.parse(
        JSON.stringify(tuitionCase)
      )}
    />
  );
}