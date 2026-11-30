import {
  MEMBER_ROLES,
  RoleFilterSchema,
  type MemberDetail,
  type MemberSummary,
  type RoleFilter,
  type TeamOverview,
} from "@/contracts/member";
import {
  defaultMemberRepository,
  type MemberRepository,
} from "@/server/member-repository";

export class InvalidRoleError extends Error {
  readonly code = "INVALID_ROLE" as const;

  constructor(receivedRole: string) {
    super(
      `Tham số role '${receivedRole}' không hợp lệ. Các giá trị hợp lệ: ALL, ${MEMBER_ROLES.join(", ")}.`,
    );
    this.name = "InvalidRoleError";
  }
}

export class MemberNotFoundError extends Error {
  readonly code = "MEMBER_NOT_FOUND" as const;

  constructor(memberId: string) {
    super(`Không tìm thấy hồ sơ thành viên với mã '${memberId}'.`);
    this.name = "MemberNotFoundError";
  }
}

export function normalizeRoleFilter(rawRole?: string | null): RoleFilter {
  if (!rawRole || rawRole.trim() === "") {
    return "ALL";
  }
  const normalized = rawRole.trim().toUpperCase();
  const parsed = RoleFilterSchema.safeParse(normalized);
  if (!parsed.success) {
    throw new InvalidRoleError(rawRole);
  }
  return parsed.data;
}

function toMemberSummary(member: MemberDetail): MemberSummary {
  return {
    id: member.id,
    fullName: member.fullName,
    role: member.role,
    roleTitle: member.roleTitle,
    avatarUrl: member.avatarUrl ?? null,
    shortBio: member.shortBio,
    skills: member.skills,
  };
}

export class MemberService {
  constructor(
    private readonly repository: MemberRepository = defaultMemberRepository,
  ) {}

  async getTeamOverview(): Promise<TeamOverview> {
    const dataset = await this.repository.load();
    return dataset.team;
  }

  async listMembers(rawRole?: string | null): Promise<MemberSummary[]> {
    const roleFilter = normalizeRoleFilter(rawRole);
    const dataset = await this.repository.load();

    const filtered =
      roleFilter === "ALL"
        ? dataset.members
        : dataset.members.filter((member) => member.role === roleFilter);

    return filtered.map(toMemberSummary);
  }

  async getMemberById(id: string): Promise<MemberDetail> {
    const trimmedId = id.trim();
    if (!trimmedId) {
      throw new MemberNotFoundError(id);
    }

    const dataset = await this.repository.load();
    const member = dataset.members.find((item) => item.id === trimmedId);
    if (!member) {
      throw new MemberNotFoundError(trimmedId);
    }

    return member;
  }
}

export const defaultMemberService = new MemberService();
