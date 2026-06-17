type Props = {
  tuitionCase: {
    title: string;
    subject: string;
    level: string;
    location: string;
    budgetPerHour: number;
    status: string;
  };
};

export default function CaseInfo({
  tuitionCase,
}: Props) {
  return (
    <section className="rounded-2xl border bg-white p-6">
      <h2 className="mb-6 text-xl font-semibold">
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