"use client";

import {
  useForm,
  useFieldArray,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  TutorProfileSchema,
  TutorProfileInput,
} from "@/validations/tutor-profile.validation";


import { toast } from "sonner";

type TutorProfileFormProps = {
  initialData: {
    displayName: string;
    qualifications: string[];
    experiences: string[];
  } | null;
};

export default function TutorProfileForm({
  initialData,
}: TutorProfileFormProps) {
  const isEditMode = !!initialData;

  const {
    register,
    control,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<TutorProfileInput>({
    resolver: zodResolver(
      TutorProfileSchema
    ),

    defaultValues: {
      displayName:
        initialData?.displayName ?? "",

      qualifications:
        initialData?.qualifications ??
        [""],

      experiences:
        initialData?.experiences ??
        [""],
    },
  });

  const {
    fields: qualificationFields,

    append:
      appendQualification,

    remove:
      removeQualification,
  } = useFieldArray({
    control,
    name: "qualifications" as never, 
  });

  const {
    fields: experienceFields,

    append: appendExperience,

    remove: removeExperience,
  } = useFieldArray({
    control,
    name: "experiences" as never,
  });

  async function onSubmit(
    values: TutorProfileInput
  ) {
    try {

     

      console.log(values);

     const response = await fetch(
    "/api/tutors/profile",
    {
      method: isEditMode
        ? "PUT"
        : "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(values),
    }
  );

  const data =
    await response.json();


 debugger;

  if (!response.ok) {
    toast.error(
      data.message ||
        "Something went wrong"
    );

    return;
  }

  toast.success(data.message);







      // alert(
      //   isEditMode
      //     ? "Profile Updated"
      //     : "Profile Created"
      // );
    } catch (error) {
      console.error(error);

        toast.error(
    "Unable to save profile. Please try again."
  );

    }
  }

  return (
    <form
      onSubmit={handleSubmit(
        onSubmit
      )}
      className="space-y-8 rounded-2xl border bg-white p-8 shadow-sm"
    >
      {/* Display Name */}

      <div>
        <label className="mb-2 block text-sm font-medium">
          Display Name
        </label>

        <input
          {...register(
            "displayName"
          )}
          type="text"
          placeholder="John Tan"
          className="w-full rounded-xl border px-4 py-3"
        />

        {errors.displayName && (
          <p className="mt-1 text-sm text-red-500">
            {
              errors.displayName
                .message
            }
          </p>
        )}
      </div>

      {/* Qualifications */}

      <div>
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-medium">
            Qualifications
          </label>

          <button
            type="button"
            onClick={() =>
              appendQualification(
                ""
              )
            }
            className="rounded-lg border px-3 py-1 text-sm"
          >
            Add
          </button>
        </div>

        <div className="space-y-3">
          {qualificationFields.map(
            (
              field,
              index
            ) => (
              <div
                key={field.id}
                className="flex gap-2"
              >
                <input
                  {...register(
                    `qualifications.${index}`
                  )}
                  placeholder="BSc Mathematics, NUS"
                  className="w-full rounded-xl border px-4 py-3"
                />

                {qualificationFields.length >
                  1 && (
                  <button
                    type="button"
                    onClick={() =>
                      removeQualification(
                        index
                      )
                    }
                    className="rounded-lg border px-3"
                  >
                    Remove
                  </button>
                )}
              </div>
            )
          )}
        </div>

        {errors.qualifications && (
          <p className="mt-1 text-sm text-red-500">
            {
              errors
                .qualifications
                .message
            }
          </p>
        )}
      </div>

      {/* Experiences */}

      <div>
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-medium">
            Experiences
          </label>

          <button
            type="button"
            onClick={() =>
              appendExperience("")
            }
            className="rounded-lg border px-3 py-1 text-sm"
          >
            Add
          </button>
        </div>

        <div className="space-y-3">
          {experienceFields.map(
            (
              field,
              index
            ) => (
              <div
                key={field.id}
                className="flex gap-2"
              >
                <input
                  {...register(
                    `experiences.${index}`
                  )}
                  placeholder="3 years teaching Secondary Math"
                  className="w-full rounded-xl border px-4 py-3"
                />

                {experienceFields.length >
                  1 && (
                  <button
                    type="button"
                    onClick={() =>
                      removeExperience(
                        index
                      )
                    }
                    className="rounded-lg border px-3"
                  >
                    Remove
                  </button>
                )}
              </div>
            )
          )}
        </div>

        {errors.experiences && (
          <p className="mt-1 text-sm text-red-500">
            {
              errors
                .experiences
                .message
            }
          </p>
        )}
      </div>

      {/* Submit */}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-black py-3 text-white disabled:opacity-50"
      >
        {isSubmitting
          ? "Saving..."
          : isEditMode
          ? "Update Profile"
          : "Create Profile"}
      </button>
    </form>
  );
}