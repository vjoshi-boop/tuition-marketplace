import {
  NextRequest,
  NextResponse,
} from "next/server";

import { auth } from "@/auth";

import { connectDB } from "@/lib/db";

import { User } from "@/models/User";

import { TuitionCase } from "@/models/TuitionCase";

import { CreateCaseSchema } from "@/validations/case.validation";

export async function POST(
  request: NextRequest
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

    const body =
      await request.json();

    const validatedData =
      CreateCaseSchema.parse(
        body
      );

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

    const tuitionCase =
      await TuitionCase.create({
        ...validatedData,

        ownerId: user._id,
      });

    return NextResponse.json(
      {
        success: true,
        message:
          "Case created successfully",
        data: tuitionCase,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(error);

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