import { NextRequest, NextResponse } from "next/server";
import {
  defaultMemberService,
  MemberNotFoundError,
} from "@/server/member-service";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const member = await defaultMemberService.getMemberById(id);

    return NextResponse.json({ member }, { status: 200 });
  } catch (error) {
    if (error instanceof MemberNotFoundError) {
      return NextResponse.json(
        {
          error: {
            code: error.code,
            message: error.message,
          },
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        error: {
          code: "INTERNAL_ERROR",
          message: "Không thể tải thông tin chi tiết thành viên lúc này.",
        },
      },
      { status: 500 },
    );
  }
}
