import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TeamMembersSection } from "@/components/TeamMembersSection";
import type { MemberSummary } from "@/contracts/member";

const allMembers: MemberSummary[] = [
  {
    id: "member-pm",
    fullName: "Nguyễn Khắc Thành",
    role: "PM",
    roleTitle: "Product / Project Manager",
    avatarUrl: null,
    shortBio: "PM bio",
    skills: ["Scrum"],
  },
  {
    id: "member-ba",
    fullName: "Trần Minh Anh",
    role: "BA",
    roleTitle: "Business Analyst",
    avatarUrl: null,
    shortBio: "BA bio",
    skills: ["SRS"],
  },
  {
    id: "member-fe",
    fullName: "Lê Hoàng Nam",
    role: "FE",
    roleTitle: "Frontend Developer",
    avatarUrl: null,
    shortBio: "FE bio",
    skills: ["React"],
  },
  {
    id: "member-be",
    fullName: "Phạm Quốc Bảo",
    role: "BE",
    roleTitle: "Backend Developer",
    avatarUrl: null,
    shortBio: "BE bio",
    skills: ["Node.js"],
  },
];

describe("RoleFilterBar & Filtering (#6)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("defaults to All, filters by role via API, highlights active filter, and resets to All", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ members: allMembers, total: 4, filter: "ALL" }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            members: [allMembers[2]],
            total: 1,
            filter: "FE",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ members: allMembers, total: 4, filter: "ALL" }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      );

    render(<TeamMembersSection />);

    const allButton = screen.getByRole("button", { name: /^All$/i });
    const feButton = screen.getByRole("button", { name: /^FE$/i });
    expect(allButton).toHaveAttribute("aria-pressed", "true");
    expect(feButton).toHaveAttribute("aria-pressed", "false");

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Khắc Thành")).toBeInTheDocument();
    });

    await user.click(feButton);

    await waitFor(() => {
      expect(screen.getByText("Lê Hoàng Nam")).toBeInTheDocument();
      expect(screen.queryByText("Nguyễn Khắc Thành")).not.toBeInTheDocument();
    });
    expect(feButton).toHaveAttribute("aria-pressed", "true");
    expect(allButton).toHaveAttribute("aria-pressed", "false");
    expect(fetchSpy).toHaveBeenNthCalledWith(
      2,
      "/api/members?role=FE",
      expect.anything(),
    );

    await user.click(allButton);

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Khắc Thành")).toBeInTheDocument();
      expect(screen.getByText("Phạm Quốc Bảo")).toBeInTheDocument();
    });
  });

  it("shows friendly empty state when filtered API returns 0 members", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ members: allMembers, total: 4, filter: "ALL" }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ members: [], total: 0, filter: "BA" }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      );

    render(<TeamMembersSection />);
    await waitFor(() => {
      expect(screen.getByText("Trần Minh Anh")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /^BA$/i }));

    expect(
      await screen.findByText(/Chưa có thành viên nào thuộc vai trò BA/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Xem tất cả thành viên/i }),
    ).toBeInTheDocument();
  });
});
