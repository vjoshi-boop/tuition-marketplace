"use client";

import { useState } from "react";

import { toast } from "sonner";

type Props = {
  caseId: string;
};

export default function UploadDocumentForm({
  caseId,
}: Props) {
  const [loading, setLoading] =
    useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const form =
      event.currentTarget;

    const formData =
      new FormData(form);

    const file =
      formData.get("file");

    if (!file) {
      toast.error(
        "Please select a file"
      );
      return;
    }

    setLoading(true);

    try {
      const response =
        await fetch(
          `/api/cases/${caseId}/documents`,
          {
            method: "POST",
            body: formData,
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message
        );
      }

      toast.success(
        data.message
      );

      form.reset();

      window.location.reload();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Upload failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex items-center gap-4"
    >
      <input
        type="file"
        name="file"
        required
        className="block w-full rounded-lg border p-2"
      />

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {loading
          ? "Uploading..."
          : "Upload"}
      </button>
    </form>
  );
}