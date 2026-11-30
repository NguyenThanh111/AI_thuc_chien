import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TeamMembersSection } from "@/components/TeamMembersSection";
import type { MemberSummary } from "@/contracts/member";

const mockMembers: MemberSummary[] = [
  {
    id: "member-pm",
    fullName: "Nguyễn Khắc Thành",
    role: "PM",
    roleTitle: "Product / Project Manager",
    avatarUrl: null,
    shortBio: "Định hướng phạm vi MVP và quản trị sprint.",
    skills: ["Product Strategy", "Agile / Scrum"],
  },
  {
    id: "member-ba",
    fullName: "Trần Minh Anh",
    role: "BA",
    roleTitle: "Business Analyst",
    avatarUrl: null,
    shortBio: "Chuẩn hóa SRS và Acceptance Criteria.",
    skills: ["SRS / PRD", "API Contract"],
  },
  {
    id: "member-fe",
    fullName: "Lê Hoàng Nam",
    role: "FE",
    roleTitle: "Frontend Developer",
    avatarUrl: null,
    shortBio: "Xây dựng giao diện responsive mượt mà.",
    skills: ["TypeScript", "Next.js"],
  },
  {
    id: "member-be",
    fullName: "Phạm Quốc Bảo",
    role: "BE",
    roleTitle: "Backend Developer",
    avatarUrl: null,
    shortBio: "Thiết kế REST API ổn định và kiểm thử.",
    skills: ["Node.js", "REST API"],
  },
];

describe("TeamMembersSection (#4)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows loading skeletons then renders 4 member cards with initials fallback and skills", async () => {
    let resolveFetch: ((value: Response) => void) | undefined;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        }),
    );

    render(<TeamMembersSection />);

    expect(screen.getByRole("status", { name: /Đang tải danh sách thành viên/i })).toBeInTheDocument();

    resolveFetch?.(
      new Response(
        JSON.stringify({ members: mockMembers, total: 4, filter: "ALL" }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Khắc Thành")).toBeInTheDocument();
    });

    expect(fetchSpy).toHaveBeenCalledWith(
      "/api/members?role=ALL",
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    expect(screen.getByText("Trần Minh Anh")).toBeInTheDocument();
    expect(screen.getByText("Lê Hoàng Nam")).toBeInTheDocument();
    expect(screen.getByText("Phạm Quốc Bảo")).toBeInTheDocument();
    expect(screen.getByText("Product Strategy")).toBeInTheDocument();
    expect(screen.getByText("NT")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Xem chi tiết/i })).toHaveLength(4);
  });

  it("renders friendly error alert and reloads when Retry is clicked", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            error: { code: "INTERNAL_ERROR", message: "Backend tạm thời gián đoạn" },
          }),
          { status: 500, headers: { "Content-Type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ members: mockMembers, total: 4, filter: "ALL" }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      );

    render(<TeamMembersSection />);

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/Backend tạm thời gián đoạn/i);

    const retryButton = screen.getByRole("button", { name: /Thử lại/i });
    await user.click(retryButton);

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Khắc Thành")).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });
});
