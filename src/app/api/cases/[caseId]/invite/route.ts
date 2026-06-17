import {
  NextRequest,
  NextResponse,
} from "next/server";

import { auth } from "@/auth";

import { connectDB } from "@/lib/db";

import { User } from "@/models/User";
import { Invitation } from "@/models/Invitation";
import { TuitionCase } from "@/models/TuitionCase";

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

    const body =
      await request.json();

    const { tutorId } = body;

    if (!tutorId) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Tutor id is required",
        },
        {
          status: 400,
        }
      );
    }

    await connectDB();

    const parent =
      await User.findOne({
        email: session.user.email,
      });

    if (!parent) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Parent not found",
        },
        {
          status: 404,
        }
      );
    }

    const tuitionCase =
      await TuitionCase.findById(
        caseId
      );

    if (!tuitionCase) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Case not found",
        },
        {
          status: 404,
        }
      );
    }

    if (
      tuitionCase.ownerId.toString() !==
      parent._id.toString()
    ) {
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

    const tutor =
      await User.findById(
        tutorId
      );

    if (!tutor) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Tutor not found",
        },
        {
          status: 404,
        }
      );
    }

    const existingInvitation =
      await Invitation.findOne({
        caseId,
        tutorId,
      });

    if (
      existingInvitation
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Tutor already invited",
        },
        {
          status: 409,
        }
      );
    }

    await Invitation.create({
      caseId,
      tutorId,
      invitedBy:
        parent._id,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Invitation sent successfully",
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


export async function DELETE(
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

    const body =
      await request.json();

    const { tutorId } = body;

    if (!tutorId) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Tutor id is required",
        },
        {
          status: 400,
        }
      );
    }

    await connectDB();

    const parent =
      await User.findOne({
        email: session.user.email,
      });

    if (!parent) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Parent not found",
        },
        {
          status: 404,
        }
      );
    }

    const tuitionCase =
      await TuitionCase.findById(
        caseId
      );

    if (!tuitionCase) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Case not found",
        },
        {
          status: 404,
        }
      );
    }

    if (
      tuitionCase.ownerId.toString() !==
      parent._id.toString()
    ) {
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

    const invitation =
      await Invitation.findOneAndDelete(
        {
          caseId,
          tutorId,
        }
      );

    if (!invitation) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invitation not found",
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
          "Invitation revoked successfully",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "Delete Invitation Error:",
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