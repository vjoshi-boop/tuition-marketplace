import { NextRequest, NextResponse } from "next/server";

import { auth } from "@/auth";

import { connectDB } from "@/lib/db";
import cloudinary from "@/lib/cloudinary";

import { User } from "@/models/User";
import { DocumentModel } from "@/models/DocumentModel";

export async function DELETE(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      documentsId: string;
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

    await connectDB();

    const { documentsId } =  await params;


   
    

     
    const doc =
      await DocumentModel.findOne({
        _id: documentsId,
      });

    if (!doc) {
      return NextResponse.json(
        {
          success: false,
          message: "Document not found",
        },
        {
          status: 404,
        }
      );

    }
    // Delete from Cloudinary
  
    await cloudinary.uploader.destroy(
      doc.cloudinaryPublicId
    );

    // Delete from DB
    await DocumentModel.deleteOne({
      _id: documentsId,
    });
  
    return NextResponse.json(
      {
        success: true,
        message:
          "Document deleted successfully",
      },
      {
        status: 200,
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