import { auth } from "@/auth";
import { redirect } from "next/navigation";

import DashboardHeader from "@/components/dashboard/DashboardHeader";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    return redirect("/login");
  }

  return (
    <section className="min-h-screen bg-slate-50">
      <DashboardHeader
        email={
          session.user.email ?? ""
        }
        role={
          session.user.role ?? ""
        }
      />

      <main className="mx-auto max-w-7xl p-6">
        {children}
      </main>
    </section>
  );
}