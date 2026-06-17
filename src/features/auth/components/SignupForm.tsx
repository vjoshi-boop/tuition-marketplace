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

      const response = await fetch(
        "/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result =
        await response.json();


      console.log(result);





      if (!response.ok) {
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
      


      if(result2?.error) {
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
          <label className="mb-2 block text-sm font-medium">
            Email
          </label>

          <input
            type="email"
            placeholder="john@example.com"
            {...register("email")}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-black"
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
          <label className="mb-2 block text-sm font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="********"
            {...register("password")}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-black"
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
          <label className="mb-2 block text-sm font-medium">
            Role
          </label>

          <select
            {...register("role")}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-black"
          >
            <option value={UserRole.PARENT}>
              Parent
            </option>

            <option value={UserRole.TUTOR}>
              Tutor
            </option>
          </select>

          {errors.role && (
            <p className="mt-1 text-sm text-red-500">
              {
                errors.role
                  .message
              }
            </p>
          )}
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

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-black py-3 font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? "Creating Account..."
            : "Create Account"}
        </button>
      </form>
    </div>
  );
}