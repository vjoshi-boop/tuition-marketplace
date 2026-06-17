import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { TutorProfile } from "@/models/TutorProfile";
import {
    TutorProfileSchema,
} from "@/validations/tutor-profile.validation";




export async function GET() {
    try {
        const session = await auth();

        if (!session?.user?.email) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized",
                },
                { status: 401 }
            );
        }




        await connectDB();

        const user = await User.findOne({
            email: session.user.email,
        });

        if (!user) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User not found",
                },
                { status: 404 }
            );
        }

        const profile =
            await TutorProfile.findOne({
                userId: user._id,
            }).lean();

        return NextResponse.json(
            {
                success: true,
                data: profile,
            },
            {
                status: 200,
            }
        );
    } catch (error) {
        console.error(
            "GET Tutor Profile Error:",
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
                { status: 401 }
            );
        }


        if (session?.user?.role !== "tutor") {
            return NextResponse.json(
                {
                    success: false,
                    message: "Forbidden",
                },
                {
                    status: 403,
                }
            );
        }



        await connectDB();

        const body = await request.json();

        const validationResult =
            TutorProfileSchema.safeParse(body);

        if (!validationResult.success) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Validation failed",
                    errors:
                        validationResult.error.flatten()
                            .fieldErrors,
                },
                {
                    status: 400,
                }
            );
        }

        const {
            displayName,
            qualifications,
            experiences,
        } = validationResult.data;

        const user = await User.findOne({
            email: session.user.email,
        });

        if (!user) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User not found",
                },
                { status: 404 }
            );
        }

        const existingProfile =
            await TutorProfile.findOne({
                userId: user._id,
            });

        if (existingProfile) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        "Profile already exists",
                },
                {
                    status: 409,
                }
            );
        }

        const profile =
            await TutorProfile.create({
                userId: user._id,
                displayName,
                qualifications,
                experiences,
            });

        return NextResponse.json(
            {
                success: true,
                message:
                    "Profile created successfully",
                data: profile,
            },
            {
                status: 201,
            }
        );
    } catch (error) {
        console.error(
            "Create Tutor Profile Error:",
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

export async function PUT(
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
                { status: 401 }
            );
        }


        if (session?.user?.role !== "tutor") {
            return NextResponse.json(
                {
                    success: false,
                    message: "Forbidden",
                },
                {
                    status: 403,
                }
            );
        }


        await connectDB();

        const body = await request.json();

        const validationResult =
            TutorProfileSchema.safeParse(body);

        if (!validationResult.success) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Validation failed",
                    errors:
                        validationResult.error.flatten()
                            .fieldErrors,
                },
                {
                    status: 400,
                }
            );
        }

        const {
            displayName,
            qualifications,
            experiences,
        } = validationResult.data;

        const user = await User.findOne({
            email: session.user.email,
        });

        if (!user) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User not found",
                },
                { status: 404 }
            );
        }

        const profile =
            await TutorProfile.findOneAndUpdate(
                {
                    userId: user._id,
                },
                {
                    displayName,
                    qualifications,
                    experiences,
                },
                {
                    new: true,
                    runValidators: true,
                }
            );

        if (!profile) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        "Profile not found",
                },
                {
                    status: 404,
                }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message:
                    "Profile updated successfully",
                data: profile,
            },
            {
                status: 200,
            }
        );
    } catch (error) {
        console.error(
            "Update Tutor Profile Error:",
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