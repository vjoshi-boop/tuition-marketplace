"use client";

import { useState } from "react";


import { signIn } from "next-auth/react";


import { useRouter } from "next/navigation";
import { LoginSchema } from "@/validations/auth.validations";

import Link from "next/link";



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

         
        console.log(result);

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
          <label className="mb-2 block text-sm font-medium">
            Email
          </label>

          <input
            type="email"
            name="email"
            className="w-full rounded-xl border px-4 py-3"
            placeholder="john@example.com"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Password
          </label>

          <input
            type="password"
            name="password"
            className="w-full rounded-xl border px-4 py-3"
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

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-black py-3 text-white disabled:opacity-50"
        >
          {loading
            ? "Signing In..."
            : "Sign In"}
        </button>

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