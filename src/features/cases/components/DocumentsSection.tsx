


import Link from "next/link";

import { connectDB } from "@/lib/db";

import { auth } from "@/auth";
import { DocumentModel } from "@/models/DocumentModel";

import UploadDocumentForm from "./UploadDocumentForm";
import DeleteDocument from "./DeleteDocument";

type Props = {
  caseId: string;

  canUpload?: boolean;
};

export default async function DocumentsSection({
  caseId,
  canUpload = false,
}: Props) {
  await connectDB();

  const session = await auth();


  const documents =
    await DocumentModel.find({
      caseId,
    })
      .populate(
        "uploadedBy",
        "email"
      )
      .sort({
        createdAt: -1,
      })
      .lean();

  return (
    <section className="rounded-2xl border bg-white p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Documents
        </h2>
      </div>

      {canUpload && (
        <UploadDocumentForm
          caseId={caseId}
        />
      )}

      {documents.length === 0 ? (
        <div className="rounded-lg border border-dashed p-6 text-center">
          <p className="text-slate-500">
            No documents uploaded yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {documents.map(
            (document: any) => (
              <div
                key={
                  document._id.toString()
                }
                className="flex items-center justify-between rounded-xl border p-4"
              >
                <div>
                  <h3 className="font-medium">
                    {
                      document.originalName
                    }
                  </h3>

                  <p className="text-sm text-slate-500">
                    Uploaded By:
                    {" "}
                    {
                      document
                        .uploadedBy
                        ?.email
                    }
                  </p>

                  <p className="text-sm text-slate-500">
                    {(
                      document.size /
                      1024
                    ).toFixed(2)}
                    {" "}
                    KB
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {
                    session?.user?.email === document.uploadedBy?.email && (
                      <DeleteDocument

                        documentId={document._id.toString()}
                      />
                    )
                  }

                  <Link
                    href={
                      document.cloudinaryUrl
                    }
                    target="_blank"
                    className="rounded-lg border px-4 py-2"
                  >
                    View
                  </Link>

                </div>
              </div>
            )
          )}
        </div>
      )}
    </section>
  );
}