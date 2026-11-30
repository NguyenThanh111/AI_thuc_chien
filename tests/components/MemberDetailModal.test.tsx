import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemberDetailModal } from "@/components/MemberDetailModal";
import type { MemberDetail } from "@/contracts/member";

const mockDetail: MemberDetail = {
  id: "member-pm",
  fullName: "Nguyễn Khắc Thành",
  role: "PM",
  roleTitle: "Product / Project Manager",
  avatarUrl: null,
  shortBio: "Định hướng phạm vi MVP và quản trị sprint.",
  skills: ["Product Strategy", "Agile / Scrum"],
  experience: [
    {
      period: "2025 - Hiện tại",
      title: "Product / Project Manager — AI Thực Chiến Team",
      summary: "Chốt phạm vi MVP và điều phối bàn giao sprint.",
    },
  ],
  featuredProjects: [
    {
      name: "Profile Website giới thiệu Team (PM, BA, FE, BE)",
      role: "Product / Project Manager",
      description: "Thiết lập backlog trên GitHub Projects #3.",
      link: "https://github.com/NguyenThanh111/AI_thuc_chien",
    },
  ],
  contacts: {
    email: "khacthanh040106@gmail.com",
    githubUrl: "https://github.com/NguyenThanh111",
    linkedinUrl: null,
    portfolioUrl: null,
  },
};

describe("MemberDetailModal (#5)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("loads member detail from API, renders experience/projects/contacts, hides null links, and closes on Esc", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ member: mockDetail }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    render(<MemberDetailModal memberId="member-pm" onClose={onClose} />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Khắc Thành")).toBeInTheDocument();
    });

    expect(
      screen.getByText("Profile Website giới thiệu Team (PM, BA, FE, BE)"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Product / Project Manager — AI Thực Chiến Team"),
    ).toBeInTheDocument();

    const emailLink = screen.getByRole("link", {
      name: /khacthanh040106@gmail.com/i,
    });
    expect(emailLink).toHaveAttribute(
      "href",
      "mailto:khacthanh040106@gmail.com",
    );

    const githubLink = screen.getByRole("link", { name: /GitHub/i });
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");

    expect(screen.queryByRole("link", { name: /LinkedIn/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Portfolio/i })).not.toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("shows error state with Retry and Close actions when detail fetch fails", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            error: { code: "MEMBER_NOT_FOUND", message: "Không tìm thấy hồ sơ" },
          }),
          { status: 404, headers: { "Content-Type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ member: mockDetail }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      );

    render(<MemberDetailModal memberId="member-pm" onClose={onClose} />);

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/Không tìm thấy hồ sơ/i);

    await user.click(screen.getByRole("button", { name: /Thử lại/i }));
    await waitFor(() => {
      expect(screen.getByText("Nguyễn Khắc Thành")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Đóng hồ sơ/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
