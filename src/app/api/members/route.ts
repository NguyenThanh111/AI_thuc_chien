import { NextRequest, NextResponse } from "next/server";
import {
  defaultMemberService,
  InvalidRoleError,
  normalizeRoleFilter,
} from "@/server/member-service";

export async function GET(request: NextRequest) {
  try {
    const roleParam = request.nextUrl.searchParams.get("role");
    const filter = normalizeRoleFilter(roleParam);
    const members = await defaultMemberService.listMembers(roleParam);

    return NextResponse.json(
      {
        members,
        total: members.length,
        filter,
      },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof InvalidRoleError) {
      return NextResponse.json(
        {
          error: {
            code: error.code,
            message: error.message,
          },
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        error: {
          code: "INTERNAL_ERROR",
          message: "Không thể tải danh sách thành viên lúc này.",
        },
      },
      { status: 500 },
    );
  }
}
