"use client";

import { useState } from "react";
import {
  useForm,
  useWatch,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  CreateCaseInput,
  CreateCaseSchema,
} from "@/validations/case.validation";

import {
  SUBJECT_OPTIONS,
  LEVEL_OPTIONS,
} from "@/constants/case-options";

import { useRouter } from "next/navigation";

import { toast } from "sonner";
import Button from "@/atoms/Button";
import FormLabel from "@/atoms/Label";
import FormInput from "@/atoms/Input";
import FormSelect from "@/atoms/Select";

export default function CreateCaseForm() {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);



  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<CreateCaseInput>({
    resolver: zodResolver(
      CreateCaseSchema
    ) as any,
    defaultValues: {
      budgetPerHour: 50,
    },
  });


  const budgetValue =
    useWatch({
      control,
      name: "budgetPerHour",
    }) || 0;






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

        <FormLabel htmlFor="title" >Title</FormLabel>

        <FormInput
          {...register("title")}
          placeholder="Need Math Tutor"
          id="title"
        ></FormInput>

        <p className="mt-1 text-sm text-red-500">
          {errors.title?.message}
        </p>
      </div>

      {/* Subject */}

      <div>

        <FormLabel htmlFor="subject" >Subject</FormLabel>

        <FormSelect
          {...register("subject")}

          id="subject"

          error={errors.subject
            ?.message}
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

        </FormSelect>

      </div>

      {/* Level */}

      <div>

        <FormLabel htmlFor="level" >Level</FormLabel>


        <FormSelect
          {...register("level")}

          id="level"

          error={errors.level?.message}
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

        </FormSelect>

      </div>

      {/* Location */}

      <div>

        <FormLabel htmlFor="location" >Location</FormLabel>

        <FormInput
          {...register("location")}
          placeholder="Remote"
          id="location"
        ></FormInput>

        <p className="mt-1 text-sm text-red-500">
          {
            errors.location
              ?.message
          }
        </p>
      </div>

      {/* Budget */}

      {/* <div>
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
      </div> */}

      <div>

        <FormLabel htmlFor="budgetPerHour" >Budget Per Hour</FormLabel>

        <div className="flex items-center overflow-hidden rounded-xl border">
          <button
            type="button"
            onClick={() =>
              setValue(
                "budgetPerHour",
                Math.max(
                  0,
                  Number(budgetValue) - 10
                ),
                {
                  shouldValidate: true,
                }
              )
            }
            className="border-r px-4 py-3 text-lg font-semibold"
          >
            -
          </button>

            


          {/* <input
            id="budgetPerHour"
            type="number"
            {...register(
              "budgetPerHour",
              {
                valueAsNumber: true,
              }
            )}
            className="w-full px-4 py-3 text-center outline-none"
          
          /> */}

           <FormInput
         type="number"
            {...register(
              "budgetPerHour",
              {
                valueAsNumber: true,
              }
            )}
              className="text-center outline-none border-none"
           placeholder="Enter budget"
           id="budgetPerHour"
        ></FormInput>

          <button
            type="button"
            onClick={() =>
              setValue(
                "budgetPerHour",
                Number(budgetValue) + 10,
                {
                  shouldValidate: true,
                }
              )
            }
            className="border-l px-4 py-3 text-lg font-semibold"
          >
            +
          </button>





        </div>

        <p className="mt-1 text-sm text-red-500">
          {errors.budgetPerHour?.message}
        </p>
      </div>


      <Button
        type="submit"
        loading={loading}
        loadingText="Creating..."
        className="w-full"
      >
        Create Case
      </Button>
    </form>
  );
}