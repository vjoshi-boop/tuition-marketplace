// src/app/page.tsx

import Link from "next/link";

import { connectDB } from "@/lib/db";

import { User } from "@/models/User";
import { TutorProfile } from "@/models/TutorProfile";
import { TuitionCase } from "@/models/TuitionCase";
import { Invitation } from "@/models/Invitation";

export default async function Home() {
  await connectDB();

  const [
    usersCount,
    tutorsCount,
    casesCount,
    invitationsCount,
    recentCases,
    recentTutors,
  ] = await Promise.all([
    User.countDocuments(),
    TutorProfile.countDocuments(),
    TuitionCase.countDocuments(),
    Invitation.countDocuments(),

    TuitionCase.find()
      .sort({ createdAt: -1 })
      .limit(6)
      .lean(),

    TutorProfile.find()
      .sort({ createdAt: -1 })
      .limit(6)
      .lean(),
  ]);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}

      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <span className="rounded-full border px-4 py-2 text-sm">
              Tuition Marketplace
            </span>

            <h1 className="mt-6 text-6xl font-bold tracking-tight">
              Connect Parents
              <br />
              With The Right Tutors
            </h1>

            <p className="mt-6 text-lg text-slate-600">
              Create tuition cases, invite tutors,
              share documents and manage
              learning opportunities from a
              single platform.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                href="/signup"
                className="rounded-xl bg-black px-6 py-3 text-white"
              >
                Get Started
              </Link>

              <Link
                href="/login"
                className="rounded-xl border px-6 py-3"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-6 md:grid-cols-4">
          <StatCard
            title="Users"
            value={usersCount}
          />

          <StatCard
            title="Tutors"
            value={tutorsCount}
          />

          <StatCard
            title="Cases"
            value={casesCount}
          />

          <StatCard
            title="Invitations"
            value={invitationsCount}
          />
        </div>
      </section>

      {/* Recent Cases */}

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold">
            Recent Tuition Cases
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {recentCases.map((item: any) => (
            <div
              key={item._id.toString()}
              className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1"
            >
              <h3 className="font-semibold">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {item.subject}
              </p>

              <p className="text-sm text-slate-500">
                {item.level}
              </p>

              <p className="mt-4 font-medium">
                ${item.budgetPerHour}/hr
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tutors */}

      <section className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="mb-8 text-3xl font-bold">
          Featured Tutors
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {recentTutors.map((tutor: any) => (
            <div
              key={tutor._id.toString()}
              className="rounded-2xl border bg-white p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
                {tutor.displayName
                  ?.charAt(0)
                  ?.toUpperCase()}
              </div>

              <h3 className="font-semibold">
                {tutor.displayName}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {
                  tutor.qualifications?.[0]
                }
              </p>

              <p className="mt-2 text-sm text-slate-500">
                {
                  tutor.experiences?.[0]
                }
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-10 text-center text-3xl font-bold">
            Platform Features
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            <FeatureCard
              title="Case Management"
              description="Create and manage tuition cases."
            />

            <FeatureCard
              title="Tutor Invitations"
              description="Invite tutors directly to cases."
            />

            <FeatureCard
              title="Document Sharing"
              description="Upload and share files securely."
            />
          </div>
        </div>
      </section>

      {/* Footer */}

      <footer className="border-t bg-slate-50 py-8">
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-slate-500">
          Tuition Marketplace © 2026
        </div>
      </footer>
    </main>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border bg-white p-6">
      <p className="text-sm text-slate-500">
        {title}
      </p>

      <h3 className="mt-2 text-4xl font-bold">
        {value}
      </h3>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border p-6">
      <h3 className="text-xl font-semibold">
        {title}
      </h3>

      <p className="mt-3 text-slate-500">
        {description}
      </p>
    </div>
  );
}