import LogoutButton from "./LogoutButton";

type DashboardHeaderProps = {
  email: string;
  role: string;
};

export default function DashboardHeader({
  email,
  role,
}: DashboardHeaderProps) {
  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4">
      <div>
        <h1 className="text-lg font-semibold">
          Dashboard
        </h1>

        <p className="text-sm text-slate-500">
          {email}
        </p>

        <span className="inline-flex rounded-full bg-slate-100 px-2 py-1 text-xs font-medium capitalize">
          {role}
        </span>
      </div>

      <LogoutButton />
    </header>
  );
}