import { auth } from "@/auth";
import { redirect } from "next/navigation";

import { connectDB } from "@/lib/db";
import { TuitionCase } from "@/models/TuitionCase";

import ParentDashboard from "@/features/parent-dashboard/ParentDashboard";
import { console } from "inspector";

type Props = {
  searchParams: Promise<{
    page?: string;
    title?: string;
    subject?: string;
    level?: string;
  }>;
};

export default async function ParentDashboardPage({
  searchParams,
}: Props) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  if (session.user.role !== "parent") {
    redirect("/dashboard");
  }

  const params = await searchParams;

  const page = Number(params.page || 1);

  const limit = 10;

  const skip = (page - 1) * limit;

  await connectDB();

  const query: Record<string, unknown> = {
    ownerId: session.user.id,
  };


  if (params.title) {
    query.title = {
      $regex: params.title,
      $options: "i",
    };
  }

  if (params.subject) {
    query.subject = params.subject;
  }

  if (params.level) {
    query.level = params.level;
  }

  const [cases, totalCases] =
    await Promise.all([
      TuitionCase.find(query)
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit)
        .lean(),

      TuitionCase.countDocuments(query),

      
    ]);

  return (
    <ParentDashboard
      cases={JSON.parse(
        JSON.stringify(cases)
      )}
      page={page}
      totalCases={totalCases}
      limit={limit}
    />
  );
}


