"use client";

import {
  useForm,
  useFieldArray,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import Button from "@/atoms/Button";
import FormInput from "@/atoms/Input";
import FormLabel from "@/atoms/Label";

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
        <FormLabel htmlFor="displayName">
          Display Name
        </FormLabel>

        <FormInput
          id="displayName"
          {...register("displayName")}
          type="text"
          placeholder="John Tan"
          className="w-full"
        />

        {errors.displayName && (
          <p className="mt-1 text-sm text-red-500">
            {errors.displayName.message}
          </p>
        )}
      </div>

      {/* Qualifications */}

      <div>
        <div className="mb-3 flex items-center justify-between">
          <FormLabel>Qualifications</FormLabel>

          <Button
            type="button"
            variant="secondary"
            className="rounded-lg px-3 py-1 text-sm"
            onClick={() => appendQualification("")}
          >
            Add
          </Button>
        </div>

        <div className="space-y-3">
          {qualificationFields.map((field, index) => (
            <div key={field.id} className="flex gap-2">
              <FormInput
                {...register(`qualifications.${index}`)}
                placeholder="BSc Mathematics, NUS"
                className="w-full"
              />

              {qualificationFields.length > 1 && (
                <Button
                  type="button"
                  variant="secondary"
                  className="rounded-lg px-3"
                  onClick={() => removeQualification(index)}
                >
                  Remove
                </Button>
              )}
            </div>
          ))}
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
          <FormLabel>Experiences</FormLabel>

          <Button
            type="button"
            variant="secondary"
            className="rounded-lg px-3 py-1 text-sm"
            onClick={() => appendExperience("")}
          >
            Add
          </Button>
        </div>

        <div className="space-y-3">
          {experienceFields.map((field, index) => (
            <div key={field.id} className="flex gap-2">
              <FormInput
                {...register(`experiences.${index}`)}
                placeholder="3 years teaching Secondary Math"
                className="w-full"
              />

              {experienceFields.length > 1 && (
                <Button
                  type="button"
                  variant="secondary"
                  className="rounded-lg px-3"
                  onClick={() => removeExperience(index)}
                >
                  Remove
                </Button>
              )}
            </div>
          ))}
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

      <Button
        type="submit"
        disabled={isSubmitting}
        loading={isSubmitting}
        loadingText="Saving..."
        className="w-full"
      >
        {isEditMode ? "Update Profile" : "Create Profile"}
      </Button>
    </form>
  );
}