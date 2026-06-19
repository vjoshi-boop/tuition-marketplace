"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  RegisterInput,
  RegisterSchema,
} from "@/validations/auth.validations";

import { UserRole } from "@/constants/roles";

import { useRouter } from "next/navigation";


import { signIn } from "next-auth/react";


import apiService from "@/services/api.service";
import FormLabel from "@/atoms/Label";
import FormInput from "@/atoms/Input";
import FormSelect from "@/atoms/Select";
import Button from "@/atoms/Button";


type RegisterResponse = {
  success: boolean;
  message: string;
};

export default function SignupForm() {

  const router = useRouter();
  const [apiError, setApiError] = useState("");
  const [apiSuccess, setApiSuccess] = useState("");


  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
    reset,
  } = useForm<RegisterInput>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: "",
      password: "",
      role: UserRole.PARENT,
    },
  });

  async function onSubmit(
    data: RegisterInput
  ) {
    try {
      setApiError("");
      setApiSuccess("");

      // const response = await fetch(
      //   "/api/auth/register",
      //   {
      //     method: "POST",
      //     headers: {
      //       "Content-Type":
      //         "application/json",
      //     },
      //     body: JSON.stringify(data),
      //   }
      // );

      const result = await apiService.post<RegisterResponse, RegisterInput>("/api/auth/register", data);

      // const result = await response.json();


      console.log(result);

      if (result.success === false) {
        setApiError(
          result.message ||
          "Registration failed"
        );
        return;
      }

      setApiSuccess(
        "Account created successfully."
      );


      const result2 = await signIn(
        "credentials",
        {
          email: data.email as string,
          password:
            data.password as string,
          redirect: false,
        });

      if (result2?.error) {
        setApiError("Failed to sign in after registration.");
        return;
      }

      reset();

      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);


    } catch {
      setApiError(
        "Something went wrong. Please try again."
      );
    }
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Create Account
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Join the tuition marketplace
          as a Parent or Tutor.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(
          onSubmit
        )}
        className="space-y-5"
      >
        <div>
          <FormLabel htmlFor="email">Email </FormLabel>
          <FormInput type="email"
            placeholder="john@example.com"
            id="email"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {
                errors.email
                  .message
              }
            </p>
          )}
        </div>

        <div>
          <FormLabel htmlFor="password">Password </FormLabel>

          <FormInput type="password"
            placeholder="********"
            id="password"
            {...register("password")}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {
                errors.password
                  .message
              }
            </p>
          )}
        </div>

        <div>
          <FormLabel htmlFor="role">Role </FormLabel>
          <FormSelect id="role"   {...register("role")} error={errors.role?.message} >
            <option value={UserRole.PARENT}>
              Parent
            </option>

            <option value={UserRole.TUTOR}>
              Tutor
            </option>

          </FormSelect>
        </div>

        {apiError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {apiError}
          </div>
        )}

        {apiSuccess && (
          <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-600">
            {apiSuccess}
          </div>
        )}

        <Button
          type="submit"
          loading={isSubmitting}
          loadingText="Creating Account..."
          className="w-full font-medium hover:opacity-90"
        >
          Create Account
        </Button>
      </form>
    </div>
  );
}