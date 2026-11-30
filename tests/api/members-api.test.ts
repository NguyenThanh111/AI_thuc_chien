import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET as getMembers } from "@/app/api/members/route";
import { GET as getMemberById } from "@/app/api/members/[id]/route";
import { GET as getTeam } from "@/app/api/team/route";
import {
  ApiErrorResponseSchema,
  MemberDetailResponseSchema,
  MembersListResponseSchema,
  TeamOverviewResponseSchema,
} from "@/contracts/member";

describe("Backend API & Data Contract (#2)", () => {
  describe("GET /api/team", () => {
    it("returns HTTP 200 with validated team overview", async () => {
      const response = await getTeam();
      expect(response.status).toBe(200);

      const json: unknown = await response.json();
      const parsed = TeamOverviewResponseSchema.parse(json);

      expect(parsed.team.name).toBe("AI Thực Chiến Team");
      expect(parsed.team.contactEmail).toBe("khacthanh040106@gmail.com");
      expect(parsed.team.slogan.length).toBeGreaterThan(0);
      expect(parsed.team.about.length).toBeGreaterThan(0);
    });
  });

  describe("GET /api/members", () => {
    it("returns HTTP 200 with all 4 members covering PM, BA, FE, BE", async () => {
      const request = new NextRequest("http://localhost:3000/api/members");
      const response = await getMembers(request);
      expect(response.status).toBe(200);

      const json: unknown = await response.json();
      const parsed = MembersListResponseSchema.parse(json);

      expect(parsed.members).toHaveLength(4);
      const roles = parsed.members.map((m) => m.role);
      expect(roles).toEqual(expect.arrayContaining(["PM", "BA", "FE", "BE"]));
      for (const member of parsed.members) {
        expect(member.id.length).toBeGreaterThan(0);
        expect(member.fullName.length).toBeGreaterThan(0);
        expect(member.roleTitle.length).toBeGreaterThan(0);
        expect(member.shortBio.length).toBeGreaterThan(0);
        expect(member.skills.length).toBeGreaterThan(0);
      }
    });

    it.each(["PM", "BA", "FE", "BE"] as const)(
      "filters accurately when role=%s",
      async (role) => {
        const request = new NextRequest(
          `http://localhost:3000/api/members?role=${role}`,
        );
        const response = await getMembers(request);
        expect(response.status).toBe(200);

        const parsed = MembersListResponseSchema.parse(await response.json());
        expect(parsed.members).toHaveLength(1);
        expect(parsed.members[0]?.role).toBe(role);
      },
    );

    it("supports case-insensitive role=all and role=fe", async () => {
      const allReq = new NextRequest("http://localhost:3000/api/members?role=all");
      const allRes = await getMembers(allReq);
      expect(allRes.status).toBe(200);
      expect(MembersListResponseSchema.parse(await allRes.json()).members).toHaveLength(4);

      const feReq = new NextRequest("http://localhost:3000/api/members?role=fe");
      const feRes = await getMembers(feReq);
      expect(feRes.status).toBe(200);
      const feData = MembersListResponseSchema.parse(await feRes.json());
      expect(feData.members).toHaveLength(1);
      expect(feData.members[0]?.role).toBe("FE");
    });

    it("returns HTTP 400 with standardized error envelope for invalid role", async () => {
      const request = new NextRequest(
        "http://localhost:3000/api/members?role=DEVOPS",
      );
      const response = await getMembers(request);
      expect(response.status).toBe(400);

      const parsed = ApiErrorResponseSchema.parse(await response.json());
      expect(parsed.error.code).toBe("INVALID_ROLE");
      expect(parsed.error.message).toContain("DEVOPS");
    });
  });

  describe("GET /api/members/:id", () => {
    it("returns HTTP 200 with experience, featuredProjects, and contacts for valid id", async () => {
      const request = new NextRequest(
        "http://localhost:3000/api/members/member-pm",
      );
      const response = await getMemberById(request, {
        params: Promise.resolve({ id: "member-pm" }),
      });
      expect(response.status).toBe(200);

      const parsed = MemberDetailResponseSchema.parse(await response.json());
      expect(parsed.member.id).toBe("member-pm");
      expect(parsed.member.role).toBe("PM");
      expect(parsed.member.experience.length).toBeGreaterThan(0);
      expect(parsed.member.featuredProjects[0]?.name).toBe(
        "Profile Website giới thiệu Team (PM, BA, FE, BE)",
      );
      expect(parsed.member.contacts.email).toBe("khacthanh040106@gmail.com");
    });

    it("returns HTTP 404 with standardized error envelope for non-existent id", async () => {
      const request = new NextRequest(
        "http://localhost:3000/api/members/member-unknown",
      );
      const response = await getMemberById(request, {
        params: Promise.resolve({ id: "member-unknown" }),
      });
      expect(response.status).toBe(404);

      const parsed = ApiErrorResponseSchema.parse(await response.json());
      expect(parsed.error.code).toBe("MEMBER_NOT_FOUND");
    });
  });
});
