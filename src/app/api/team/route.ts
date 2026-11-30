import { NextResponse } from "next/server";
import { defaultMemberService } from "@/server/member-service";

export async function GET() {
  try {
    const team = await defaultMemberService.getTeamOverview();
    return NextResponse.json({ team }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        error: {
          code: "INTERNAL_ERROR",
          message: "Không thể tải thông tin tổng quan của team lúc này.",
        },
      },
      { status: 500 },
    );
  }
}
