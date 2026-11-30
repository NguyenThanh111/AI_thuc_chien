import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSection } from "@/components/HeroSection";
import type { TeamOverview } from "@/contracts/member";

const mockTeam: TeamOverview = {
  name: "AI Thực Chiến Team",
  slogan: "Xây dựng sản phẩm tinh gọn, chuẩn quy trình, bàn giao đúng hẹn.",
  about:
    "Đội ngũ 4 thành viên chuyên môn hóa toàn trình (PM, BA, FE, BE) phối hợp theo quy trình open-sdlc-skills.",
  contactEmail: "khacthanh040106@gmail.com",
  ctaLabel: "Khám phá đội ngũ",
};

describe("HeroSection (#3)", () => {
  it("renders team name, slogan, and about description", () => {
    render(<HeroSection team={mockTeam} />);

    expect(
      screen.getByRole("heading", { level: 1, name: /AI Thực Chiến Team/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(mockTeam.slogan)).toBeInTheDocument();
    expect(screen.getByText(mockTeam.about)).toBeInTheDocument();
  });

  it("renders prominent CTA link scrolling to #team and safe contact link", () => {
    render(<HeroSection team={mockTeam} />);

    const ctaLink = screen.getByRole("link", { name: /Khám phá đội ngũ/i });
    expect(ctaLink).toHaveAttribute("href", "#team");

    const contactLink = screen.getByRole("link", { name: /Liên hệ hợp tác/i });
    expect(contactLink).toHaveAttribute(
      "href",
      "mailto:khacthanh040106@gmail.com",
    );
  });
});
