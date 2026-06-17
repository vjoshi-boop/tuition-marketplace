import { SALT_ROUNDS } from "@/constants/auth.constants";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { RegisterSchema } from "@/validations/auth.validations";

import bcrypt from "bcryptjs";

import { NextRequest, NextResponse } from "next/server";



export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();

    const validationResult = RegisterSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors:
            validationResult.error.flatten().fieldErrors,
        },
        {
          status: 400,
        }
      );
    }

    const {
      email,
      password,
      role,
    } = validationResult.data;

    const existingUser =
      await User.findOne({
        email,
      });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message:
            "An account with this email already exists",
        },
        {
          status: 409,
        }
      );
    }

    const hashedPassword =
      await bcrypt.hash(password, SALT_ROUNDS);

    const user = await User.create({
      email,
      password: hashedPassword,
      role,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "User registered successfully",
        data: {
          id: user._id,
          email: user.email,
          role: user.role,
        },
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "Register API Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong. Please try again later.",
      },
      {
        status: 500,
      }
    );
  }
}