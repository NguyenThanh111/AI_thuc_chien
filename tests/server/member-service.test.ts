import { describe, expect, it } from "vitest";
import {
  InvalidRoleError,
  MemberNotFoundError,
  MemberService,
} from "@/server/member-service";
import type { MemberRepository } from "@/server/member-repository";
import type { SeedDataset } from "@/contracts/member";

const fixtureDataset: SeedDataset = {
  team: {
    name: "Demo Team",
    slogan: "Fast & Clean",
    about: "Demo description",
    contactEmail: "demo@example.com",
    ctaLabel: "Meet Team",
  },
  members: [
    {
      id: "m-pm",
      fullName: "Ada PM",
      role: "PM",
      roleTitle: "Product Manager",
      avatarUrl: null,
      shortBio: "Leads product",
      skills: ["Scrum"],
      experience: [{ period: "2025", title: "PM", summary: "Shipped MVP" }],
      featuredProjects: [
        {
          name: "Profile Website giới thiệu Team (PM, BA, FE, BE)",
          role: "PM",
          description: "MVP scope",
          link: "https://github.com/NguyenThanh111/AI_thuc_chien",
        },
      ],
      contacts: {
        email: "demo@example.com",
        githubUrl: "https://github.com/NguyenThanh111",
        linkedinUrl: null,
        portfolioUrl: null,
      },
    },
    {
      id: "m-fe",
      fullName: "Grace FE",
      role: "FE",
      roleTitle: "Frontend Developer",
      avatarUrl: null,
      shortBio: "Builds UI",
      skills: ["React", "TypeScript"],
      experience: [{ period: "2025", title: "FE", summary: "Built UI" }],
      featuredProjects: [
        {
          name: "Profile Website giới thiệu Team (PM, BA, FE, BE)",
          role: "FE",
          description: "UI build",
          link: null,
        },
      ],
      contacts: {
        email: "demo@example.com",
        githubUrl: null,
        linkedinUrl: null,
        portfolioUrl: null,
      },
    },
  ],
};

class InMemoryMemberRepository implements MemberRepository {
  async load(): Promise<SeedDataset> {
    return fixtureDataset;
  }
}

describe("MemberService", () => {
  const service = new MemberService(new InMemoryMemberRepository());

  it("projects summary fields only when listing members", async () => {
    const members = await service.listMembers();
    expect(members).toHaveLength(2);
    expect(members[0]).not.toHaveProperty("experience");
    expect(members[0]).not.toHaveProperty("contacts");
  });

  it("throws InvalidRoleError for unsupported role filter", async () => {
    await expect(service.listMembers("QA")).rejects.toThrow(InvalidRoleError);
  });

  it("throws MemberNotFoundError for missing member id", async () => {
    await expect(service.getMemberById("nope")).rejects.toThrow(
      MemberNotFoundError,
    );
  });
});
