import { z } from "zod";

export const MEMBER_ROLES = ["PM", "BA", "FE", "BE"] as const;
export const ROLE_FILTER_OPTIONS = ["ALL", ...MEMBER_ROLES] as const;

export const MemberRoleSchema = z.enum(MEMBER_ROLES);
export type MemberRole = z.infer<typeof MemberRoleSchema>;

export const RoleFilterSchema = z.enum(ROLE_FILTER_OPTIONS);
export type RoleFilter = z.infer<typeof RoleFilterSchema>;

export const ExperienceItemSchema = z.object({
  period: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
});
export type ExperienceItem = z.infer<typeof ExperienceItemSchema>;

export const FeaturedProjectSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
  link: z.string().url().nullable().optional(),
});
export type FeaturedProject = z.infer<typeof FeaturedProjectSchema>;

export const MemberContactsSchema = z.object({
  email: z.string().email().nullable().optional(),
  linkedinUrl: z.string().url().nullable().optional(),
  githubUrl: z.string().url().nullable().optional(),
  portfolioUrl: z.string().url().nullable().optional(),
});
export type MemberContacts = z.infer<typeof MemberContactsSchema>;

export const MemberSummarySchema = z.object({
  id: z.string().min(1),
  fullName: z.string().min(1),
  role: MemberRoleSchema,
  roleTitle: z.string().min(1),
  avatarUrl: z.string().url().nullable().optional().default(null),
  shortBio: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
});
export type MemberSummary = z.infer<typeof MemberSummarySchema>;

export const MemberDetailSchema = MemberSummarySchema.extend({
  experience: z.array(ExperienceItemSchema),
  featuredProjects: z.array(FeaturedProjectSchema),
  contacts: MemberContactsSchema,
});
export type MemberDetail = z.infer<typeof MemberDetailSchema>;

export const TeamOverviewSchema = z.object({
  name: z.string().min(1),
  slogan: z.string().min(1),
  about: z.string().min(1),
  contactEmail: z.string().email(),
  ctaLabel: z.string().min(1),
});
export type TeamOverview = z.infer<typeof TeamOverviewSchema>;

export const SeedDatasetSchema = z.object({
  team: TeamOverviewSchema,
  members: z.array(MemberDetailSchema).min(1),
});
export type SeedDataset = z.infer<typeof SeedDatasetSchema>;

export const TeamOverviewResponseSchema = z.object({
  team: TeamOverviewSchema,
});
export type TeamOverviewResponse = z.infer<typeof TeamOverviewResponseSchema>;

export const MembersListResponseSchema = z.object({
  members: z.array(MemberSummarySchema),
  total: z.number().int().nonnegative(),
  filter: RoleFilterSchema,
});
export type MembersListResponse = z.infer<typeof MembersListResponseSchema>;

export const MemberDetailResponseSchema = z.object({
  member: MemberDetailSchema,
});
export type MemberDetailResponse = z.infer<typeof MemberDetailResponseSchema>;

export const ApiErrorResponseSchema = z.object({
  error: z.object({
    code: z.enum(["INVALID_ROLE", "MEMBER_NOT_FOUND", "INTERNAL_ERROR"]),
    message: z.string().min(1),
  }),
});
export type ApiErrorResponse = z.infer<typeof ApiErrorResponseSchema>;
