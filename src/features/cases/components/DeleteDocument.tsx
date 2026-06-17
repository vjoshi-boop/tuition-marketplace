
"use client";

import { useState } from "react";

import { toast } from "sonner";

type Props = {
   
    documentId?: string;
};

export default function DeleteDocument({
  
    documentId,
}: Props) {
    const [loading, setLoading] =
        useState(false);

    async function handleDelete(      event: React.FormEvent<HTMLFormElement>) {
        setLoading(true);
        try {
            const response =
                await fetch(`/api/documents/${documentId}`,{method: "DELETE"});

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

        <button
            onClick={(e) => handleDelete(e as unknown as React.FormEvent<HTMLFormElement>)}
            type="button"
            disabled={loading}
            className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
        >
            {loading
                ? "Deleting ..."
                : "Delete"}
        </button>

    );
}