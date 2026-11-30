import {
  ApiErrorResponseSchema,
  MemberDetailResponseSchema,
  MembersListResponseSchema,
  type MemberDetail,
  type MemberSummary,
  type RoleFilter,
} from "@/contracts/member";

export class ApiClientError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

async function parseErrorMessage(response: Response): Promise<{
  message: string;
  code?: string;
}> {
  try {
    const raw: unknown = await response.json();
    const parsed = ApiErrorResponseSchema.safeParse(raw);
    if (parsed.success) {
      return {
        message: parsed.data.error.message,
        code: parsed.data.error.code,
      };
    }
  } catch {
    // Fallback to generic message if body is not valid JSON
  }

  return {
    message:
      "Không thể kết nối đến máy chủ. Vui lòng kiểm tra kết nối và thử lại.",
  };
}

export async function fetchMembers(
  role: RoleFilter = "ALL",
  signal?: AbortSignal,
): Promise<MemberSummary[]> {
  const response = await fetch(
    `/api/members?role=${encodeURIComponent(role)}`,
    {
      signal,
    },
  );

  if (!response.ok) {
    const { message, code } = await parseErrorMessage(response);
    throw new ApiClientError(message, response.status, code);
  }

  const raw: unknown = await response.json();
  const parsed = MembersListResponseSchema.parse(raw);
  return parsed.members;
}

export async function fetchMemberDetail(
  memberId: string,
  signal?: AbortSignal,
): Promise<MemberDetail> {
  const response = await fetch(
    `/api/members/${encodeURIComponent(memberId)}`,
    {
      signal,
    },
  );

  if (!response.ok) {
    const { message, code } = await parseErrorMessage(response);
    throw new ApiClientError(message, response.status, code);
  }

  const raw: unknown = await response.json();
  const parsed = MemberDetailResponseSchema.parse(raw);
  return parsed.member;
}
