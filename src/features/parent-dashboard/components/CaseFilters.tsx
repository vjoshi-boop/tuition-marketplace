"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";


import {
  SUBJECT_OPTIONS,
  LEVEL_OPTIONS,

  BUDGET_OPTIONS,
} from "@/constants/case-options";

export default function CaseFilters() {
  const router = useRouter();

  const [title, setTitle] =
    useState("");

  function applyFilter() {
    router.push(
      `/dashboard/parent?title=${title}`
    );
  }

  return (
    <div className="rounded-xl border bg-white p-4">
      <div className="grid gap-4 md:grid-cols-4">
        <input
          placeholder="Search title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="rounded-xl border px-4 py-2"
        />

        <select className="rounded-xl border px-4 py-2">
          <option value="">
            All Subjects
          </option>



          {

SUBJECT_OPTIONS.map(
            (subject) => (
              <option
                key={subject}
                value={subject}
              >
                {subject}
              </option>
            )
          ) }

        </select>

        <select className="rounded-xl border px-4 py-2">
          <option value="">
            All Levels
          </option>


      

          


        </select>

        <button
          onClick={applyFilter}
          className="rounded-xl bg-black text-white"
        >
          Search
        </button>
      </div>
    </div>
  );
}