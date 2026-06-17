import Link from "next/link";

import CaseInfo from "./CaseInfo";
import DocumentsSection from "./DocumentsSection";

type Props = {
  tuitionCase: {
    _id: string;
    title: string;
    subject: string;
    level: string;
    location: string;
    budgetPerHour: number;
    status: string;
  };
};

export default function TutorCaseDetails({
  tuitionCase,
}: Props) {


  console.log("Tuition Case:", tuitionCase);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Case Details
        </h1>

        <Link
          href="/dashboard/tutor"
          className="rounded-lg border px-4 py-2"
        >
          Back
        </Link>
      </div>

      <CaseInfo
        tuitionCase={tuitionCase}
      />

      <DocumentsSection
        caseId={tuitionCase._id}
        canUpload={true}
      />
    </div>
  );
}