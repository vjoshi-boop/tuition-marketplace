import Link from "next/link";

import DocumentsSection from "./DocumentsSection";
import InvitedTutorsSection from "./InvitedTutorsSection";

import Pagination from "./Pagination";

type Tutor = {
  _id: string;
  displayName: string;
  qualifications: string[];
  experiences: string[];
  isInvited: boolean;
};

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

  tutors: Tutor[];

    currentPage: number;

  totalPages: number;
};

export default function CaseDetails({
  tuitionCase,
  tutors,
  currentPage,
  totalPages
}: Props) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Case Details
        </h1>

        <Link
          href="/dashboard/parent"
          className="rounded-lg border px-4 py-2"
        >
          Back
        </Link>
      </div>

      <section className="rounded-2xl border bg-white p-6">
        <h2 className="mb-4 text-xl font-semibold">
          Information
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <InfoItem
            label="Title"
            value={tuitionCase.title}
          />

          <InfoItem
            label="Subject"
            value={tuitionCase.subject}
          />

          <InfoItem
            label="Level"
            value={tuitionCase.level}
          />

          <InfoItem
            label="Location"
            value={tuitionCase.location}
          />

          <InfoItem
            label="Budget"
            value={`$${tuitionCase.budgetPerHour}/hr`}
          />

          <InfoItem
            label="Status"
            value={tuitionCase.status}
          />
        </div>
      </section>

      <DocumentsSection

        caseId={tuitionCase._id}
        canUpload={true}
      />

      <InvitedTutorsSection
        caseId={tuitionCase._id}
        tutors={tutors}
      />

      <Pagination
  currentPage={currentPage}
  totalPages={totalPages}
/>



    </div>
  );
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-sm text-slate-500">
        {label}
      </p>

      <p className="font-medium">
        {value}
      </p>
    </div>
  );
}