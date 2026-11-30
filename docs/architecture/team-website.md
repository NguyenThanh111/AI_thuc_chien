# Design: Website giới thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30  
**Status:** accepted  
**Stack:** TypeScript 5.x (strict) + Next.js 15 (App Router) + React 19 + Tailwind CSS + Zod + Vitest + Playwright + Docker  
**SRS Reference:** [`docs/product/team-website-srs.md`](../product/team-website-srs.md)  
**Target Issues:** `#1` (Epic), `#2`–`#7` (Phase 1 MVP)

---

## Problem

AI Thực Chiến Team (4 vai trò: `PM`, `BA`, `FE`, `BE`) cần một website công khai chuyên nghiệp để đối tác, khách hàng và nhà tuyển dụng xem nhanh tổng quan nhóm, lọc theo vai trò, xem hồ sơ chi tiết từng thành viên và liên hệ qua email/GitHub. Dữ liệu thành viên phải được phục vụ động từ Backend API (không hardcode trong UI) để tách biệt rõ hợp đồng dữ liệu FE–BE và dễ nâng cấp sang PostgreSQL / Admin CMS ở các Sprint sau (`#8`–`#10`).

---

## Design

Hệ thống áp dụng kiến trúc **Modular Monolith** trên Next.js App Router (TypeScript toàn trình), phân tách rành mạch 4 lớp bên trong cùng một deployable container:

1. **Shared Typed Contract (`src/contracts/member.ts`)**: Single source of truth bằng Zod schemas + inferred TypeScript types cho toàn bộ request query, API response và error envelope. Cả Backend Route Handlers lẫn Frontend API Client đều parse dữ liệu qua cùng bộ schema này.
2. **Backend Data & Service Layer (`src/server/`)**:
   - `member-repository.ts`: Interface `MemberRepository` + adapter `JsonSeedMemberRepository` đọc dữ liệu từ `data/team-members-seed.json` (đồng bộ từ `docs/product/team-members-seed.json`), validate qua Zod khi nạp.
   - `member-service.ts`: Nghiệp vụ thuần (pure logic) xử lý lọc vai trò (`ALL | PM | BA | FE | BE`), projection danh sách tóm tắt vs chi tiết đầy đủ, và chuẩn hóa lỗi `400`/`404`.
3. **REST API Routes (`src/app/api/`)**:
   - `GET /api/health` — Kiểm tra sức khỏe dịch vụ (dùng cho Docker healthcheck & smoke test).
   - `GET /api/team` — Thông tin tổng quan Team (tên, slogan, about, contactEmail, ctaLabel).
   - `GET /api/members?role={ALL|PM|BA|FE|BE}` — Danh sách thành viên (200 / 400).
   - `GET /api/members/:id` — Hồ sơ chi tiết thành viên (200 / 404).
4. **Frontend UI (`src/components/`, `src/lib/api-client.ts`, `src/app/page.tsx`)**:
   - `api-client.ts`: Typed client parse response bằng Zod (tuyệt đối không dùng `as SomeType`).
   - `HeroSection`: Tổng quan team, quy trình 4 vai trò, CTA cuộn mượt tới `#team` và CTA email.
   - `RoleFilterBar`: Thanh lọc `All`, `PM`, `BA`, `FE`, `BE` có trạng thái active và truy cập bàn phím.
   - `TeamMembersSection` & `MemberCard`: Gọi `GET /api/members`, hiển thị lưới responsive (1 / 2 / 4 cột), fallback avatar chữ cái đầu, loading skeleton, error state + nút Retry, empty state.
   - `MemberDetailModal`: Gọi `GET /api/members/:id`, hiển thị kinh nghiệm, dự án tiêu biểu, link liên hệ an toàn (`rel="noopener noreferrer"` / `mailto:`), ẩn link rỗng, hỗ trợ loading/error/retry riêng và đóng bằng nút Đóng / nền mờ / phím `Esc`.

```mermaid
flowchart LR
  Browser["Browser (Desktop / Tablet / Mobile)"] -->|GET /| Page["Next.js Page (App Router)"]
  Page --> UI["React UI Components\n(Hero, RoleFilter, Cards, Modal)"]
  UI -->|fetch + Zod parse| Client["Typed API Client\n(src/lib/api-client.ts)"]
  Client -->|GET /api/team\nGET /api/members?role=\nGET /api/members/:id| API["Next.js Route Handlers\n(src/app/api/**)"]
  API -->|Zod validation| Service["MemberService\n(src/server/member-service.ts)"]
  Service -->|MemberRepository interface| Repo["JsonSeedMemberRepository"]
  Repo --> Seed[("data/team-members-seed.json")]
```

### Failure Paths
- Tham số `?role=` không thuộc `ALL | PM | BA | FE | BE` → API trả `HTTP 400` với `{ error: { code: "INVALID_ROLE", message: "..." } }`.
- Tham số `:id` không tồn tại → API trả `HTTP 404` với `{ error: { code: "MEMBER_NOT_FOUND", message: "..." } }`.
- Lỗi đọc nguồn dữ liệu / lỗi mạng / timeout → API trả `HTTP 500`; Frontend bắt lỗi ở `api-client.ts` và render trạng thái lỗi thân thiện + nút **Thử lại** mà không làm vỡ layout.
- Ảnh đại diện `avatarUrl` rỗng hoặc tải lỗi (`onError`) → chuyển mượt sang avatar chữ cái đầu theo màu vai trò.

### Deployment Shape
- Multi-stage `Dockerfile` (Node 22 Alpine, `output: "standalone"`), chạy non-root user, expose port `3000`, tích hợp `HEALTHCHECK` gọi `/api/health`.
- `docker-compose.yml` cho chạy cục bộ và kiểm chứng môi trường giống production.
- Cấu hình qua biến môi trường (`PORT`, `TEAM_SEED_PATH` tùy chọn); không nhúng secret vào image.

---

## Language choices

| Component | Language | Why this one | Type gate in CI |
| :--- | :--- | :--- | :--- |
| Frontend UI (Next.js / React / Tailwind) | TypeScript | Ngôn ngữ chuẩn của browser theo `open-sdlc-skills`, chia sẻ trực tiếp hợp đồng Zod với API | `tsc --noEmit` (`strict: true`, `noUncheckedIndexedAccess: true`) |
| Backend API & Data Layer (Next.js Route Handlers) | TypeScript (Node LTS, ESM) | BFF/IO-bound web backend gọn nhẹ phục vụ dữ liệu thành viên, dùng chung schema Zod với FE để tránh drift hợp đồng | `tsc --noEmit` + Zod runtime parsing tại mọi boundary |

---

## Contracts

Nguồn chân lý duy nhất: [`src/contracts/member.ts`](../../src/contracts/member.ts) (Zod schemas + TypeScript types được suy diễn bằng `z.infer`).

| Boundary | Endpoint / Schema | Format | Status Codes | Source of Truth |
| :--- | :--- | :--- | :--- | :--- |
| Team Overview | `GET /api/team` (`TeamOverviewResponseSchema`) | JSON | `200`, `500` | `src/contracts/member.ts` |
| Member List | `GET /api/members?role={ALL\|PM\|BA\|FE\|BE}` (`MembersListResponseSchema`) | JSON | `200`, `400`, `500` | `src/contracts/member.ts` |
| Member Detail | `GET /api/members/:id` (`MemberDetailResponseSchema`) | JSON | `200`, `404`, `500` | `src/contracts/member.ts` |
| Error Envelope | `ApiErrorResponseSchema` | JSON | `400`, `404`, `500` | `src/contracts/member.ts` |
| Healthcheck | `GET /api/health` | JSON | `200` | `src/app/api/health/route.ts` |

---

## Test strategy

Mọi thành phần đều có test viết trước khi cài đặt (TDD red → green → refactor) và chạy tự động trong GitHub Actions CI:

1. **Contract & Service Unit Tests (`tests/api/members-api.test.ts`, `tests/server/member-service.test.ts`)** — Vitest:
   - `GET /api/members` trả `200` với đủ 4 vai trò `PM`, `BA`, `FE`, `BE` và vượt qua `MembersListResponseSchema.parse`.
   - `GET /api/members?role=PM|BA|FE|BE|ALL` (case-insensitive) lọc chính xác; `role=INVALID` trả `400` đúng `ApiErrorResponseSchema`.
   - `GET /api/members/:id` trả `200` đủ `experience`, `featuredProjects` (có dự án `Profile Website giới thiệu Team (PM, BA, FE, BE)`), `contacts` (có `khacthanh040106@gmail.com`); ID không tồn tại trả `404`.
   - `GET /api/team` trả `200` đủ thông tin team.
   - Real `JsonSeedMemberRepository` đọc trực tiếp seed file thật (không mock nội bộ repository).
2. **Frontend Component Tests (`tests/components/*.test.tsx`)** — Vitest + `@testing-library/react`:
   - `HeroSection.test.tsx`: Hiển thị tên team, slogan, mô tả, CTA button kích hoạt cuộn tới `#team`.
   - `TeamMembersSection.test.tsx`: Trạng thái loading skeleton → hiển thị 4 thẻ từ API → fallback avatar chữ cái đầu → trạng thái lỗi + nút Retry hoạt động.
   - `MemberDetailModal.test.tsx`: Mở modal gọi `GET /api/members/:id`, loading riêng, lỗi + Retry, hiển thị kinh nghiệm/dự án/link (`mailto:`, `rel="noopener noreferrer"`), ẩn link `null`, đóng bằng nút Đóng, nền mờ, phím `Esc`.
   - `RoleFilterBar.test.tsx`: Mặc định `All`, chuyển `PM`/`BA`/`FE`/`BE` cập nhật active state & danh sách, hiển thị empty-state khi API trả mảng rỗng.
   - Chỉ fake `fetch` ở boundary mạng (seam sở hữu bởi `api-client.ts`).
3. **E2E Happy-Path Tests (`e2e/happy-path.spec.ts` → `e2e/E2E-REPORT.md`)** — Playwright (Chromium):
   - Chạy thực trên production build (`next start`) ở 3 mốc viewport: Desktop (`1280×800`), Tablet (`768×1024`), Mobile (`375×812`).
   - Chụp ảnh từng bước Happy Path (Hero → CTA → 4 thẻ → Lọc vai trò → Xem chi tiết → Đóng modal) và kiểm tra `scrollWidth <= innerWidth`.
4. **CI Gate (`.github/workflows/ci.yml`)**:
   - `npm run typecheck` (`tsc --noEmit`)
   - `npm run lint`
   - `npm test` (Vitest unit + contract + component)
   - `npm run build` (Next.js production build)
   - `npm run test:e2e` (Playwright E2E against live app)

---

## Delivery slices

Mỗi slice tương ứng 1 Issue & 1 Pull Request độc lập theo Critical Path của Sprint `#1`:

1. **Slice 1 — Contract & Backend API (`#2`, Contract-first):** Zod contract (`src/contracts/member.ts`), seed repository (`data/team-members-seed.json`), Route Handlers (`/api/team`, `/api/members`, `/api/members/[id]`, `/api/health`) và full unit/contract tests.
2. **Slice 2 — Hero & About Section (`#3`, song song với `#2`):** Giao diện tổng quan Team, thanh điều hướng, nút CTA cuộn mượt tới `#team`, footer liên hệ + component tests.
3. **Slice 3 — Team Members Grid & Dynamic API (`#4`, phụ thuộc `#2`):** Typed API client + 4 thẻ thành viên tải động, fallback avatar chữ cái đầu, loading skeleton, error + retry + component tests.
4. **Slice 4 — Member Detail Modal & Contacts (`#5`, phụ thuộc `#2`, `#4`):** Modal chi tiết gọi `/api/members/:id`, kinh nghiệm, dự án tiêu biểu, link liên hệ an toàn, ẩn link rỗng, đóng qua nút/backdrop/`Esc` + component tests.
5. **Slice 5 — Role Filter (`#6`, phụ thuộc `#4`):** Thanh lọc `All / PM / BA / FE / BE` gọi `/api/members?role=...`, active state, empty state + component tests.
6. **Slice 6 — Responsive Polish, E2E Proof & Docs (`#7`, phụ thuộc `#3`–`#6`):** Kiểm chứng responsive 3 mốc viewport, bộ Playwright E2E chụp ảnh từng bước, `e2e/E2E-REPORT.md`, `README.md`, `docs/DOCMAP.md`.

**Remaining dependency chain:** `#2 → #4 → (#5, #6) → #7` (độ dài tối đa 4 bước logic có chủ đích theo SRS; `#3` chạy song song ngay từ đầu).

---

## Deviations from the default stack

1. **Next.js App Router Route Handlers + Zod thay cho Go + Protobuf/gRPC + grpc-gateway:**
   - **Lý do:** Quy mô MVP là website giới thiệu 4 thành viên với 3 endpoint read-only (`GET /api/team`, `/api/members`, `/api/members/:id`) từ seed JSON. Dùng chung 1 ngôn ngữ TypeScript được phê duyệt (`open-sdlc-skills` cho phép TypeScript cho BFF/IO-bound backend) cùng Zod contract giúp loại bỏ chi phí vận hành 2 toolchain/2 lockfile, vẫn đảm bảo kiểm tra kiểu chặt ở cả compile-time (`tsc --noEmit`) và runtime (`zod.parse`).
   - **Ranh giới cô lập (Containment boundary):** Toàn bộ logic API nằm gọn trong `src/server/` và `src/app/api/`, còn Frontend chỉ giao tiếp qua `src/lib/api-client.ts`.
   - **Thay đổi ở quy mô 10x (P1/P2 `#8`–`#10`):** Thay `JsonSeedMemberRepository` bằng `PostgresMemberRepository` (Prisma/Drizzle) cho Admin CMS `#10`, hoặc tách backend thành Go/gRPC service riêng mà không cần sửa component UI.

---

## Rejected alternatives

1. **Tách riêng Go + Protobuf + grpc-gateway + Next.js (2 services):** Quá nặng so với phạm vi MVP 4 hồ sơ tĩnh/seed; tăng độ phức tạp build, codegen và thời gian triển khai mà không mang lại lợi ích latency hay concurrency thực tế ở giai đoạn này.
2. **Static JSON import trực tiếp trên Frontend (không có Backend API):** Vi phạm trực tiếp AC4 / FR-05 của SRS yêu cầu dữ liệu tải động từ Backend API, hỗ trợ lọc `?role=`, mã lỗi chuẩn `200`/`400`/`404` và dễ mở rộng sang Database ở Sprint sau.
