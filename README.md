# AI Thực Chiến Team — Website Giới Thiệu Đội Ngũ (PM, BA, FE, BE)

Website giới thiệu tổng quan **AI Thực Chiến Team** và hồ sơ chi tiết 4 thành viên (`PM`, `BA`, `FE`, `BE`), xây dựng và quản lý toàn trình theo phương pháp **`open-sdlc-skills`** (Define → Design → Plan → Build → Review → E2E Proof) đồng bộ với [GitHub Project #3](https://github.com/users/NguyenThanh111/projects/3).

---

## Tính năng MVP (Phase 1 — Đã hoàn thành `#1`–`#7`)

- **Tổng quan Team (Hero & About — `#3`):** Tên nhóm, slogan, định hướng làm việc theo quy trình 4 vai trò (`PM`, `BA`, `FE`, `BE`), nút CTA cuộn mượt xuống danh sách thành viên và liên kết liên hệ nhanh.
- **Backend REST API & Typed Data Contract (`#2`):**
  - `GET /api/health` — Kiểm tra sức khỏe dịch vụ.
  - `GET /api/team` — Thông tin tổng quan Team.
  - `GET /api/members?role={ALL|PM|BA|FE|BE}` — Danh sách tóm tắt thành viên (validate bằng Zod, trả đúng `200`/`400`/`500`).
  - `GET /api/members/:id` — Hồ sơ chi tiết thành viên gồm kinh nghiệm, dự án tiêu biểu và kênh liên hệ (`200`/`404`/`500`).
- **Danh sách 4 thẻ thành viên động (`#4`):** Gọi trực tiếp `/api/members`, fallback avatar chữ cái đầu khi thiếu ảnh, trạng thái loading skeleton và error panel kèm nút **Thử lại**.
- **Hồ sơ chi tiết & kênh liên hệ (`#5`):** Modal truy cập bàn phím gọi `GET /api/members/:id`, hiển thị kinh nghiệm, dự án tiêu biểu (*Profile Website giới thiệu Team (PM, BA, FE, BE)*), liên kết `mailto:khacthanh040106@gmail.com`, link ngoài an toàn (`rel="noopener noreferrer"`), tự động ẩn link trống, đóng bằng nút Đóng / nền mờ / phím `Esc`.
- **Bộ lọc theo vai trò (`#6`):** Lọc `All`, `PM`, `BA`, `FE`, `BE` với trạng thái active rõ ràng (`aria-pressed`) và empty-state thân thiện.
- **Responsive & E2E Proof (`#7`):** Tương thích Desktop (`1280×800` — 4 cột), Tablet (`768×1024` — 2 cột), Mobile (`375×812` — 1 cột), không cuộn ngang, kèm báo cáo ảnh chụp thực tế tại [`e2e/E2E-REPORT.md`](e2e/E2E-REPORT.md).

---

## Công nghệ sử dụng

| Lớp | Công nghệ | Lý do chọn |
| :--- | :--- | :--- |
| Frontend & Backend | **Next.js 15 (App Router)** + **React 19** + **TypeScript 5 (strict)** | 1 ngôn ngữ TypeScript toàn trình theo `open-sdlc-skills`, chia sẻ trực tiếp Data Contract FE–BE |
| Styling | **Tailwind CSS 3.4** + **Lucide React** | Utility-first gọn nhẹ, responsive rõ ràng, tối ưu bundle |
| Validation & Contract | **Zod** (`src/contracts/member.ts`) | Single source of truth kiểm chứng kiểu ở cả compile-time (`tsc --noEmit`) và runtime |
| Kiểm thử | **Vitest** + **Testing Library** + **Playwright** | Unit/Contract/Component tests nhanh + E2E trình duyệt thực kèm ảnh chụp |
| Đóng gói & CI | **Docker (multi-stage)** + **Docker Compose** + **GitHub Actions** | Đóng gói chuẩn production, tự động chạy typecheck, lint, test, build và E2E |

---

## Hướng dẫn chạy cục bộ

### Yêu cầu
- Node.js `>= 20` (khuyến nghị Node 22 LTS)
- npm `>= 10`

### Chạy phát triển (Development)
```bash
npm ci
npm run dev
```
Mở trình duyệt tại `http://localhost:3000`.

### Kiểm chứng toàn bộ cổng chất lượng (Quality Gates)
```bash
npm run typecheck   # tsc --noEmit (strict + noUncheckedIndexedAccess)
npm run lint        # ESLint Next.js
npm test            # Vitest unit, contract & component tests
npm run build       # Production build
npm run test:e2e    # Playwright E2E trên Desktop / Tablet / Mobile
```

### Chạy bằng Docker
```bash
docker compose up --build
```
Ứng dụng chạy tại `http://localhost:3000` với healthcheck tại `http://localhost:3000/api/health`.

---

## Cấu trúc thư mục

```text
├── data/team-members-seed.json       # Dữ liệu thành viên Backend (seed MVP)
├── docs/
│   ├── architecture/team-website.md  # Tài liệu thiết kế kiến trúc (/architect-design)
│   ├── product/team-website-srs.md   # Tài liệu SRS/PRD (/product-define)
│   └── DOCMAP.md                     # Bản đồ truy vết tài liệu <-> mã nguồn (/writer-docs)
├── e2e/
│   ├── happy-path.spec.ts            # Kịch bản kiểm thử E2E Playwright
│   ├── E2E-REPORT.md                 # Báo cáo kiểm thử E2E kèm ảnh chụp (/qa-e2e-test)
│   └── screenshots/                  # Ảnh chụp chứng cứ Desktop / Tablet / Mobile
├── src/
│   ├── app/                          # Next.js App Router pages & REST API routes
│   ├── components/                   # UI Components (Navbar, Hero, Cards, Filter, Modal, Footer)
│   ├── contracts/member.ts           # Zod Data Contracts (single source of truth)
│   ├── lib/                          # Typed API client & role visual helpers
│   └── server/                       # MemberRepository & MemberService
└── tests/                            # Vitest unit, API contract & React component tests
```

---

## Tài liệu dự án & Quản trị tiến độ

- **SRS / PRD:** [`docs/product/team-website-srs.md`](docs/product/team-website-srs.md)
- **Architecture Design:** [`docs/architecture/team-website.md`](docs/architecture/team-website.md)
- **E2E Test Report:** [`e2e/E2E-REPORT.md`](e2e/E2E-REPORT.md)
- **GitHub Project #3:** https://github.com/users/NguyenThanh111/projects/3
- **Liên hệ:** `khacthanh040106@gmail.com`
