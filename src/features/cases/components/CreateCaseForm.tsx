"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  CreateCaseInput,
  CreateCaseSchema,
} from "@/validations/case.validation";

import {
  SUBJECT_OPTIONS,
  LEVEL_OPTIONS,

  BUDGET_OPTIONS,
} from "@/constants/case-options";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

export default function CreateCaseForm() {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateCaseInput>({
    resolver  : zodResolver(
      CreateCaseSchema
    )as any  ,
   
  });

  async function onSubmit(
    values: CreateCaseInput
  ) {
    try {
      setLoading(true);

      const response =
        await fetch("/api/cases", {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(values),
        });

      const data =
        await response.json();

      if (!response.ok) {
        toast.error(
          data.message ||
            "Failed to create case"
        );

        return;
      }

      toast.success(
        "Case created successfully"
      );

      router.push(
        "/dashboard/parent"
      );
    } catch (error) {
      console.error(error);

      toast.error(
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(
        onSubmit 
      )}
      className="space-y-6 rounded-2xl border bg-white p-8"
    >
      {/* Title */}

      <div>
        <label className="mb-2 block text-sm font-medium">
          Title
        </label>

        <input
          {...register("title")}
          className="w-full rounded-xl border px-4 py-3"
          placeholder="Need Math Tutor"
        />

        <p className="mt-1 text-sm text-red-500">
          {errors.title?.message}
        </p>
      </div>

      {/* Subject */}

      <div>
        <label className="mb-2 block text-sm font-medium">
          Subject
        </label>

        <select
          {...register("subject")}
          className="w-full rounded-xl border px-4 py-3"
        >
          <option value="">
            Select Subject
          </option>

          {SUBJECT_OPTIONS.map(
            (subject) => (
              <option
                key={subject}
                value={subject}
              >
                {subject}
              </option>
            )
          )}
        </select>

        <p className="mt-1 text-sm text-red-500">
          {
            errors.subject
              ?.message
          }
        </p>
      </div>

      {/* Level */}

      <div>
        <label className="mb-2 block text-sm font-medium">
          Level
        </label>

        <select
          {...register("level")}
          className="w-full rounded-xl border px-4 py-3"
        >
          <option value="">
            Select Level
          </option>

          {LEVEL_OPTIONS.map(
            (level) => (
              <option
                key={level}
                value={level}
              >
                {level}
              </option>
            )
          )}
        </select>

        <p className="mt-1 text-sm text-red-500">
          {errors.level?.message}
        </p>
      </div>

      {/* Location */}

      <div>
        <label className="mb-2 block text-sm font-medium">
          Location
        </label>

        <input
          {...register("location")}
          className="w-full rounded-xl border px-4 py-3"
          placeholder="Remote"
        />

        <p className="mt-1 text-sm text-red-500">
          {
            errors.location
              ?.message
          }
        </p>
      </div>

      {/* Budget */}

      <div>
        <label className="mb-2 block text-sm font-medium">
          Budget Per Hour
        </label>

        <select
          {...register(
            "budgetPerHour"
          )}
          className="w-full rounded-xl border px-4 py-3"
        >
          <option value="">
            Select Budget
          </option>

          {BUDGET_OPTIONS.map(
            (budget) => (
              <option
                key={budget}
                value={budget}
              >
                ${budget}
              </option>
            )
          )}
        </select>

        <p className="mt-1 text-sm text-red-500">
          {
            errors
              .budgetPerHour
              ?.message
          }
        </p>
      </div>

    

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-black py-3 text-white"
      >
        {loading
          ? "Creating..."
          : "Create Case"}
      </button>
    </form>
  );
}