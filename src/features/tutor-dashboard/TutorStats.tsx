type Props = {
  invitationsCount: number;
  documentsCount: number;
};

export default function TutorStats({
  invitationsCount,
  documentsCount,
}: Props) {
  return (
    <div className="grid gap-4 ">
      <div className="rounded-2xl border bg-white p-6">
        <p className="text-sm text-slate-500">
          Invited Cases
        </p>

        <h2 className="mt-2 text-3xl font-bold">
          {invitationsCount}
        </h2>
      </div>

      {/* <div className="rounded-2xl border bg-white p-6">
        <p className="text-sm text-slate-500">
          Documents
        </p>

        <h2 className="mt-2 text-3xl font-bold">
          {documentsCount}
        </h2>
      </div> */}
    </div>
  );
}