import EmptyCases from "./EmptyCases";
import CaseCard from "./CaseCard";

export default function CaseList({
  cases,
}: {
  cases: any[];
}) {
  if (!cases.length) {
    return <EmptyCases />;
  }

  return (
    <div className="grid gap-4">
      {cases.map((item) => (
        <CaseCard
          key={item._id}
          item={item}
        />
      ))}
    </div>
  );
}