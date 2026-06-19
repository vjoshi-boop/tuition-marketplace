"use client";

import { useDocumentUpload } from "@/hooks/useDocumentUpload";
import { useState } from "react";

import { toast } from "sonner";

type Props = {
  caseId: string;
};

export default function UploadDocumentForm({
  caseId,
}: Props) {


  const { upload, loading, } = useDocumentUpload(caseId);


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
    try {

      const data = await upload(formData);
      if (!data.success) {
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

    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex items-end gap-4"
    >
      <div className="flex-1">
        <label
          htmlFor="document-file"
          className="mb-2 block text-sm font-medium"
        >
          Upload Document
        </label>
        <input
          id="document-file"
          type="file"
          name="file"
          required
          aria-label="Upload document"
          className="block w-full rounded-lg border p-2"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Uploading..." : "Upload"}
      </button>
    </form>
  );
}