import { NextRequest, NextResponse } from "next/server";

import { auth } from "@/auth";

import { connectDB } from "@/lib/db";
import cloudinary from "@/lib/cloudinary";

import { User } from "@/models/User";
import { DocumentModel } from "@/models/DocumentModel";

export async function POST(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      caseId: string;
    }>;
  }
) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const { caseId } =
      await params;

    await connectDB();

    const user =
      await User.findOne({
        email: session.user.email,
      });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        {
          status: 404,
        }
      );
    }

    const formData =
      await request.formData();

    const file =
      formData.get(
        "file"
      ) as File;

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message:
            "File is required",
        },
        {
          status: 400,
        }
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Uploaded file is empty",
        },
        {
          status: 400,
        }
      );
    }

    const MAX_FILE_SIZE =
      5 * 1024 * 1024;

    if (
      file.size >
      MAX_FILE_SIZE
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "File size must be less than 5 MB",
        },
        {
          status: 400,
        }
      );
    }

    const ALLOWED_TYPES = [
      "application/pdf",
      "image/png",
      "image/jpeg",
      "image/jpg",
    ];

    if (
      !ALLOWED_TYPES.includes(
        file.type
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Only PDF, PNG and JPG files are allowed",
        },
        {
          status: 400,
        }
      );
    }

    const bytes =
      await file.arrayBuffer();

    const buffer =
      Buffer.from(bytes);

    const uploadResult =
      await new Promise<any>(
        (
          resolve,
          reject
        ) => {
          cloudinary.uploader
            .upload_stream(
              {
                folder:
                  "tuition-marketplace",
                resource_type:
                  "auto",
              },
              (
                error,
                result
              ) => {
                if (
                  error
                ) {
                  reject(
                    error
                  );
                }

                resolve(
                  result
                );
              }
            )
            .end(buffer);
        }
      );

    const document =
      await DocumentModel.create(
        {
          originalName:
            file.name,

          mimeType:
            file.type,

          size:
            file.size,

          cloudinaryPublicId:
            uploadResult.public_id,

          cloudinaryUrl:
            uploadResult.secure_url,

          uploadedBy:
            user._id,

          caseId,
        }
      );

    return NextResponse.json(
      {
        success: true,
        message:
          "Document uploaded successfully",

        data: document,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}