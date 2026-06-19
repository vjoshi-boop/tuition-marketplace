"use client";

import { useState } from "react";


import { signIn } from "next-auth/react";


import { useRouter } from "next/navigation";
import { LoginSchema } from "@/validations/auth.validations";

import Link from "next/link";
import FormLabel from "@/atoms/Label";
import FormInput from "@/atoms/Input";
import Button from "@/atoms/Button";



export default function LoginForm() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const formData = new FormData(e.currentTarget);

      const payload = {
        email: formData.get("email"),
        password: formData.get("password"),
      };



      const validationResult =
        LoginSchema.safeParse(payload);

      if (!validationResult.success) {
        const errors =
          validationResult.error.flatten().fieldErrors;

        setError(
          errors.email?.[0] ||
          errors.password?.[0] ||
          "Invalid input"
        );

        return;
      }

      const result = await signIn(
        "credentials",
        {
          email: payload.email as string,
          password:
            payload.password as string,
          redirect: false,
        });

      if (result?.error) {
        setError(
          "Invalid email or password"
        );
        return;
      }

      setSuccess(
        "Login successful"
      );

      router.push("/dashboard");

      // Later:
      // router.push("/dashboard");
    } catch (error) {
      console.error(error);

      setError(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Welcome Back
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Login to your account.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div>

          <FormLabel htmlFor="email">Email </FormLabel>

          <FormInput type="email"
            name="email"
            id="email"
            className="w-full rounded-xl border px-4 py-3"
            placeholder="john@example.com"
            required />

        </div>

        <div>

          <FormLabel htmlFor="password">Password </FormLabel>

          <FormInput
            type="password"
            name="password"
            id="password"
            placeholder="********"
            required
          />

        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-600">
            {success}
          </div>
        )}
        <Button
          type="submit"
          loading={loading}
          loadingText="Signing In..."
           className="w-full font-medium hover:opacity-90"
        >
          Sign In
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>

          <div className="relative flex justify-center">
            <span className="bg-white px-3 text-sm text-slate-500">
              OR
            </span>
          </div>
        </div>

        <Link
          href="/signup"
          className="block w-full rounded-xl border border-slate-300 py-3 text-center font-medium hover:bg-slate-50"
        >
          Create New Account
        </Link>

      </form>
    </div>
  );
}