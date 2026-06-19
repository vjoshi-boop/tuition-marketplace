"use client";

import { useState } from "react";
import { toast } from "sonner";

export function useDocumentUpload(
  caseId: string
) {
  const [loading, setLoading] =
    useState(false);

  async function upload(
    formData: FormData
  ) {
    try {
      setLoading(true);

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

      return data;
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Upload failed"
      );

      throw error;
    } finally {
      setLoading(false);
    }
  }

  return {
    upload,
    loading,
  };
}