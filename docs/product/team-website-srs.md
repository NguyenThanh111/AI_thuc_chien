# SRS / PRD: Website giới thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30  
**Status:** accepted (Q1–Q3 đã chốt bởi `NguyenThanh111`; Q4–Q5 áp dụng mặc định đã thống nhất trong Issue #4/#5 để tiến hành thiết kế & triển khai MVP)  
**Owner:** Stakeholder / Product Team (`PM`, `BA`, `FE`, `BE`)  
**Source Input:** [`user-story-team-website.md`](../../user-story-team-website.md)  
**Target GitHub Project:** https://github.com/users/NguyenThanh111/projects/3  
**Methodology:** `open-sdlc-skills` (`/product-define`, `/pm-sprint-delivery`, `_shared/labels.md`, `_shared/estimates.md`)

---

## 1. Problem Statement (Vấn đề cần giải quyết)

- **Ai đang gặp vấn đề:**
  1. **Khách truy cập bên ngoài** (đối tác, khách hàng tiềm năng, nhà tuyển dụng) muốn đánh giá nhanh năng lực tổng thể của nhóm và hồ sơ chuyên môn của từng vai trò (`PM`, `BA`, `FE`, `BE`) trước khi liên hệ hợp tác.
  2. **Nhóm phát triển (4 thành viên)** chưa có một kênh giới thiệu tập trung, chuẩn hóa và dễ cập nhật dữ liệu (không phải sửa code cứng mỗi khi thay đổi mô tả, kỹ năng hay dự án tiêu biểu).
- **Hiện trạng & chi phí (Workaround):**
  - *Assumption to validate:* Hiện tại nhóm phải gửi rời rạc CV, slide giới thiệu hoặc link mạng xã hội từng cá nhân cho từng đối tác, gây tốn thời gian tổng hợp, thiếu đồng nhất thương hiệu và khó tạo ấn tượng chuyên nghiệp ngay lần tiếp xúc đầu tiên.
- **Bằng chứng hiện có:**
  - Chưa có dữ liệu định lượng / phỏng vấn người dùng thực tế — chỉ có yêu cầu ban đầu từ Stakeholder trong `user-story-team-website.md`. Toàn bộ giả định về hành vi và mục tiêu được ghi nhận ở mục **Open questions & assumptions** để kiểm chứng.

---

## 2. Target User (Người dùng mục tiêu)

| Vai trò người dùng | Mục tiêu chính (Job-to-be-done) |
| :--- | :--- |
| **Đối tác / Khách hàng tiềm năng** | Xem nhanh định hướng làm việc của team, năng lực chuyên môn của từng vị trí (PM, BA, FE, BE) và tìm kênh liên hệ hợp tác trong vài phút. |
| **Nhà tuyển dụng / Headhunter** | Đánh giá kỹ năng, kinh nghiệm và dự án tiêu biểu của từng thành viên, truy cập trực tiếp LinkedIn / GitHub / Email. |
| **Thành viên Team (vận hành dữ liệu)** | Cập nhật thông tin hồ sơ thành viên tập trung ở Backend (database/seed data) mà không phải chỉnh sửa mã nguồn giao diện Frontend. |

---

## 3. Success Metrics (Chỉ số đo lường thành công)

| Metric | Baseline | Target (MVP) | Cách đo / Kiểm chứng |
| :--- | :--- | :--- | :--- |
| **Tỷ lệ hoàn tất hành trình xem hồ sơ** (khách mở trang → xem chi tiết ít nhất 1 thành viên hoặc bấm CTA/liên hệ) | Unknown — instrument first | ≥ 40% phiên truy cập tương tác xem chi tiết hoặc bấm link liên hệ | Analytics event (Phase 2) / kiểm thử người dùng nội bộ (MVP) |
| **Độ tin cậy hiển thị dữ liệu động** (tỷ lệ load thành công API danh sách & chi tiết thành viên) | Unknown — chưa có hệ thống | ≥ 99% request thành công; 100% lỗi API hiển thị fallback thân thiện, không vỡ layout | Automated integration test + E2E test trên dev |
| **Thời gian tải trang ban đầu (LCP)** trên Desktop & Mobile 4G | Unknown — chưa có hệ thống | < 2.5 giây trên Desktop và < 3.5 giây trên Mobile | Lighthouse / Chrome DevTools kiểm chứng trước khi phát hành |

---

## 4. Software Requirements Specification (SRS)

### 4.1. Functional Requirements (Yêu cầu chức năng — MVP)

| Mã FR | Tên yêu cầu | Mô tả chi tiết | Truy vết AC | Độ ưu tiên |
| :--- | :--- | :--- | :--- | :--- |
| **FR-01** | Tổng quan Team (Hero / About) | Hiển thị tên team, slogan, mô tả ngắn định hướng làm việc và nút CTA điều hướng xuống khu vực danh sách thành viên hoặc khu vực liên hệ. | AC1 | P0 (MVP) |
| **FR-02** | Danh sách 4 thành viên | Hiển thị đầy đủ 4 thẻ thành viên đại diện 4 vai trò (`PM`, `BA`, `FE`, `BE`). Mỗi thẻ bắt buộc có: ảnh đại diện (có fallback nếu lỗi ảnh), họ tên, vai trò, giới thiệu ngắn (Bio) và danh sách kỹ năng nổi bật (Tags). | AC2 | P0 (MVP) |
| **FR-03** | Hồ sơ chi tiết thành viên | Khi nhấn vào thẻ thành viên hoặc nút **Xem chi tiết**, hiển thị đầy đủ thông tin mở rộng: kinh nghiệm, dự án tiêu biểu và link liên hệ (LinkedIn / GitHub / Email). | AC2 | P0 (MVP) |
| **FR-04** | Lọc theo vai trò (Role Filter) | Cung cấp bộ lọc `All`, `PM`, `BA`, `FE`, `BE`. Mặc định là `All` (hiển thị cả 4 người); chọn vai trò cụ thể chỉ hiển thị thành viên thuộc vai trò đó. | AC3 | P0 (MVP) |
| **FR-05** | Backend API quản lý dữ liệu thành viên | Backend cung cấp API trả về thông tin team/danh sách thành viên (hỗ trợ lọc theo vai trò) và API lấy chi tiết từng thành viên theo ID; dữ liệu không hardcode trên Frontend. | AC4 | P0 (MVP) |
| **FR-06** | Xử lý trạng thái Loading & Error | Frontend hiển thị trạng thái loading (skeleton/spinner) trong lúc gọi API và thông báo lỗi thân thiện kèm nút **Thử lại (Retry)** khi API lỗi hoặc quá thời gian chờ, đảm bảo không vỡ layout. | AC4 | P0 (MVP) |
| **FR-07** | Hiển thị Responsive | Giao diện tự thích ứng: Desktop hiển thị lưới 2 hoặc 4 cột cân đối; Mobile hiển thị 1 cột dọc, không phát sinh thanh cuộn ngang, thao tác chạm thuận tiện. | AC5 | P0 (MVP) |

### 4.2. Non-Functional Requirements (Yêu cầu phi chức năng)

| Mã NFR | Hạng mục | Yêu cầu kiểm chứng được |
| :--- | :--- | :--- |
| **NFR-01** | Hiệu năng (Performance) | API danh sách & chi tiết thành viên phản hồi `< 300ms` (p95) ở môi trường dev/staging; ảnh đại diện tối ưu kích thước & lazy-load. |
| **NFR-02** | Tương thích thiết bị (Responsive) | Đạt kiểm thử hiển thị ở ít nhất 3 mốc viewport: Mobile (`375px`), Tablet (`768px`), Desktop (`1280px`/`1440px`), không lỗi overflow ngang. |
| **NFR-03** | Khả năng truy cập (Accessibility) | Điều hướng được bằng bàn phím (`Tab`, `Enter`, `Esc` để đóng chi tiết thành viên), mọi ảnh có thuộc tính `alt` mô tả rõ, độ tương phản chữ đạt WCAG AA. |
| **NFR-04** | Bảo mật & Toàn vẹn dữ liệu | API chỉ trả về dữ liệu công khai (không lộ PII nhạy cảm không cần thiết); validate tham số `role` và `id`, trả đúng HTTP status (`200`, `400`, `404`, `500`); link ngoài dùng `rel="noopener noreferrer"`. |
| **NFR-05** | Khả năng bảo trì (Maintainability) | Dữ liệu thành viên tách biệt hoàn toàn khỏi mã nguồn UI; có contract dữ liệu rõ ràng giữa FE và BE (OpenAPI / JSON Schema / TypeScript types). |

### 4.3. Data Contract tối thiểu (API Contract đề xuất)

- `GET /api/members?role={ALL|PM|BA|FE|BE}` → Trả về danh sách tóm tắt thành viên:
  - `id` (string, required)
  - `fullName` (string, required)
  - `role` (`"PM" | "BA" | "FE" | "BE"`, required)
  - `roleTitle` (string, required — VD: `"Product / Project Manager"`)
  - `avatarUrl` (string | null, optional — FE có fallback initials/placeholder)
  - `shortBio` (string, required)
  - `skills` (string[], required, tối thiểu 1 tag)
- `GET /api/members/:id` → Trả về toàn bộ trường trên cộng thêm:
  - `experience` (array các mốc kinh nghiệm: `period`, `title`, `summary`)
  - `featuredProjects` (array các dự án tiêu biểu: `name`, `role`, `description`, `link?`)
  - `contacts` (`email?`, `linkedinUrl?`, `githubUrl?`, `portfolioUrl?`)

---

## 5. MVP Scope — The Core User Journey

**Core Journey (Happy Path dùng cho cả `/pm-sprint-delivery` Phase 1 và `/qa-e2e-test`):**  
Khách truy cập mở trang chủ → đọc phần Hero/About để hiểu tổng quan team → bấm nút CTA cuộn xuống khu vực thành viên → nhìn thấy đủ 4 thẻ thành viên (`PM`, `BA`, `FE`, `BE`) tải động từ Backend API → lọc thử theo một vai trò (ví dụ `FE`) → nhấn **Xem chi tiết** để xem kinh nghiệm, dự án tiêu biểu và bấm link liên hệ (Email/LinkedIn/GitHub) — toàn bộ luồng hoạt động trơn tru trên cả Desktop và Mobile.

### Danh sách P0 User Stories (MVP — 6 Stories)

#### SRS-US-01: Thiết kế cấu trúc dữ liệu & Backend API hồ sơ thành viên
- **Type label:** `feature-request` | **Workflow labels:** `product`, `phase-1-flow`, `size:M`
- **Owner Role:** `BE` (phối hợp `BA` chốt schema)
- **Priority:** `P0 (MVP)`
- **Blocked by:** none
- **Estimate:** build 3h · CI+review 4h · deploy+verify wait 1d → uncalibrated (first sprint)
- **Story:** Là một Frontend Developer / Hệ thống, tôi muốn gọi Backend API để lấy danh sách thành viên (có hỗ trợ lọc theo vai trò) và thông tin chi tiết từng thành viên để dữ liệu được quản lý tập trung và dễ cập nhật về sau.
- **Acceptance criteria:**
  - [ ] Seed data / cơ sở dữ liệu chứa đầy đủ 4 thành viên ứng với 4 vai trò `PM`, `BA`, `FE`, `BE`.
  - [ ] `GET /api/members` trả về `HTTP 200` với mảng 4 thành viên chứa đủ các trường bắt buộc (`id`, `fullName`, `role`, `roleTitle`, `avatarUrl`, `shortBio`, `skills`).
  - [ ] `GET /api/members?role=FE` (tương tự cho `PM`, `BA`, `BE`) chỉ trả về thành viên khớp vai trò; tham số `role` không hợp lệ trả về `HTTP 400` với thông báo lỗi chuẩn hóa.
  - [ ] `GET /api/members/:id` trả về `HTTP 200` kèm `experience`, `featuredProjects`, `contacts`; ID không tồn tại trả về `HTTP 404`.
  - [ ] Có unit test / contract test xác minh đầy đủ các trường hợp `200`, `400`, `404` và định dạng JSON.

#### SRS-US-02: Hiển thị tổng quan Team (Hero & About Section)
- **Type label:** `feature-request` | **Workflow labels:** `product`, `phase-1-flow`, `size:S`, `needs-verification`
- **Owner Role:** `FE` (phối hợp `PM`/`BA` chốt nội dung)
- **Priority:** `P0 (MVP)`
- **Blocked by:** none
- **Estimate:** build 1h · CI+review 2h · deploy+verify wait 1d → uncalibrated (first sprint)
- **Story:** Là một khách truy cập, tôi muốn xem phần giới thiệu tổng quan về team ngay khi vào trang để nhanh chóng nắm được tên team, slogan và định hướng làm việc.
- **Acceptance criteria:**
  - [ ] Khu vực Hero/About hiển thị rõ tên team, slogan và đoạn mô tả ngắn gọn về định hướng làm việc của nhóm.
  - [ ] Có nút CTA hiển thị nổi bật ngay trong vùng nhìn thấy đầu tiên (above the fold) trên cả Desktop và Mobile.
  - [ ] Nhấn nút CTA sẽ cuộn mượt đến khu vực danh sách thành viên (hoặc khu vực liên hệ) mà không tải lại trang.
- **Verify on dev:** Mở trang chủ trên Desktop (`1280px`) và Mobile (`375px`), kiểm tra hiển thị tên team/slogan/mô tả và bấm nút CTA xác nhận cuộn đúng tới khu vực Team Members.

#### SRS-US-03: Hiển thị danh sách 4 thẻ thành viên từ Backend API kèm Loading/Error
- **Type label:** `feature-request` | **Workflow labels:** `product`, `phase-1-flow`, `size:M`, `needs-verification`
- **Owner Role:** `FE`
- **Priority:** `P0 (MVP)`
- **Blocked by:** SRS-US-01
- **Estimate:** build 3h · CI+review 4h · deploy+verify wait 1d → uncalibrated (first sprint)
- **Story:** Là một khách truy cập, tôi muốn xem danh sách 4 thẻ thành viên (`PM`, `BA`, `FE`, `BE`) được tải động từ Backend để nắm bắt nhanh vai trò và kỹ năng nổi bật của từng người.
- **Acceptance criteria:**
  - [ ] Giao diện gọi `GET /api/members` (không hardcode dữ liệu thành viên trong code FE) và hiển thị đủ 4 thẻ ứng với `PM`, `BA`, `FE`, `BE`.
  - [ ] Mỗi thẻ hiển thị đủ: ảnh đại diện (có ảnh/chữ viết tắt fallback khi lỗi ảnh), họ tên, vai trò, bio ngắn và danh sách tags kỹ năng nổi bật.
  - [ ] Trong khi API đang tải, giao diện hiển thị trạng thái loading (skeleton/spinner) mà không làm giật/vỡ bố cục trang.
  - [ ] Khi API lỗi (5xx hoặc mất kết nối), giao diện hiển thị thông báo lỗi thân thiện kèm nút **Thử lại** để tải lại dữ liệu, không crash hoặc vỡ layout.
- **Verify on dev:** Mở trang với API hoạt động bình thường (thấy 4 thẻ đủ trường), giả lập chậm mạng (thấy loading state), và tắt/chặn API (thấy thông báo lỗi thân thiện + nút Retry hoạt động).

#### SRS-US-04: Xem hồ sơ chi tiết thành viên & kênh liên hệ
- **Type label:** `feature-request` | **Workflow labels:** `product`, `phase-1-flow`, `size:M`, `needs-verification`
- **Owner Role:** `FE`
- **Priority:** `P0 (MVP)`
- **Blocked by:** SRS-US-01, SRS-US-03
- **Estimate:** build 3h · CI+review 4h · deploy+verify wait 1d → uncalibrated (first sprint)
- **Story:** Là một khách truy cập, tôi muốn nhấn vào từng thành viên để xem đầy đủ kinh nghiệm, dự án tiêu biểu và link liên hệ để đánh giá sâu năng lực và kết nối hợp tác.
- **Acceptance criteria:**
  - [ ] Nhấn vào thẻ thành viên hoặc nút **Xem chi tiết** sẽ gọi `GET /api/members/:id` và mở khung chi tiết (Modal/Drawer) hiển thị đầy đủ: thông tin cơ bản, kinh nghiệm, dự án tiêu biểu và link liên hệ (LinkedIn / GitHub / Email).
  - [ ] Các link LinkedIn/GitHub mở tab mới an toàn (`target="_blank" rel="noopener noreferrer"`); Email dùng liên kết `mailto:`; ẩn các link nào không có dữ liệu.
  - [ ] Có trạng thái loading riêng khi tải chi tiết và thông báo lỗi thân thiện (có nút Thử lại / Đóng) nếu gọi API chi tiết thất bại.
  - [ ] Người dùng có thể đóng khung chi tiết bằng nút Đóng, bấm ra ngoài nền mờ hoặc nhấn phím `Esc`.
- **Verify on dev:** Nhấn **Xem chi tiết** trên từng thành viên (`PM`, `BA`, `FE`, `BE`), xác nhận hiển thị đủ kinh nghiệm/dự án/link liên hệ và đóng được bằng nút Close và phím `Esc`.

#### SRS-US-05: Lọc danh sách thành viên theo vai trò (Role Filter)
- **Type label:** `feature-request` | **Workflow labels:** `product`, `phase-1-flow`, `size:S`, `needs-verification`
- **Owner Role:** `FE` (tích hợp `BE`)
- **Priority:** `P0 (MVP)`
- **Blocked by:** SRS-US-03
- **Estimate:** build 2h · CI+review 2h · deploy+verify wait 1d → uncalibrated (first sprint)
- **Story:** Là một khách truy cập, tôi muốn lọc danh sách thành viên theo vai trò (`All`, `PM`, `BA`, `FE`, `BE`) để tìm nhanh đúng người phụ trách chuyên môn tôi quan tâm.
- **Acceptance criteria:**
  - [ ] Hiển thị thanh chọn lọc gồm 5 tùy chọn: `All`, `PM`, `BA`, `FE`, `BE`, trong đó `All` được chọn mặc định khi mới tải trang.
  - [ ] Khi chọn một vai trò cụ thể (ví dụ `BA`), danh sách cập nhật chỉ hiển thị thành viên có vai trò đó và tab/nút đang chọn có trạng thái active rõ ràng.
  - [ ] Chọn lại `All` hiển thị đầy đủ cả 4 thành viên.
  - [ ] Nếu kết quả lọc rỗng (trường hợp dữ liệu thay đổi), hiển thị thông báo empty-state thân thiện thay vì khoảng trắng lỗi.
- **Verify on dev:** Lần lượt bấm `All` → `PM` → `BA` → `FE` → `BE` → `All`, xác nhận số lượng thẻ và vai trò hiển thị khớp 100%.

#### SRS-US-06: Tối ưu Responsive (Desktop / Mobile) & Kiểm chứng E2E MVP
- **Type label:** `feature-request` | **Workflow labels:** `product`, `phase-1-flow`, `size:S`, `needs-verification`
- **Owner Role:** `FE` + `BA/QA`
- **Priority:** `P0 (MVP)`
- **Blocked by:** SRS-US-02, SRS-US-03, SRS-US-04, SRS-US-05
- **Estimate:** build 2h · CI+review 2h · deploy+verify wait 1d → uncalibrated (first sprint)
- **Story:** Là một khách truy cập sử dụng máy tính hoặc điện thoại, tôi muốn toàn bộ trang web hiển thị gọn gàng, dễ đọc và dễ thao tác trên mọi kích thước màn hình.
- **Acceptance criteria:**
  - [ ] Trên Desktop (`>= 1024px`), danh sách thành viên hiển thị dạng lưới 2 hoặc 4 cột đều nhau, không bị lệch chiều cao thẻ.
  - [ ] Trên Mobile (`375px–767px`), danh sách thành viên xếp 1 cột dọc, thanh lọc vai trò dễ thao tác, khung xem chi tiết vừa màn hình, không xuất hiện cuộn ngang (`scrollWidth <= innerWidth`).
  - [ ] Toàn bộ Happy Path (Hero CTA → Xem 4 thẻ → Lọc vai trò → Xem chi tiết → Đóng modal) vượt qua kiểm thử trên cả Desktop và Mobile kèm bằng chứng ảnh chụp màn hình.
- **Verify on dev:** Chạy kiểm thử viewport `1280×800`, `768×1024`, `375×812`, xác nhận không overflow ngang và các bước Happy Path đều hoạt động mượt.

---

## 6. Later Phases (Đưa sang Sprint sau — P1 / P2)

| Mã | Hạng mục | Priority | Lý do dời sang giai đoạn sau |
| :--- | :--- | :--- | :--- |
| **SRS-US-07** | Form gửi tin nhắn liên hệ trực tiếp trên web (Contact Form + Email/Webhook notification) | `P1` | MVP đã đáp ứng nhu cầu liên hệ qua link Email/LinkedIn/GitHub; form trực tiếp cần thêm chống spam (rate-limit/captcha) và luồng thông báo email. |
| **SRS-US-08** | Mục Dự án tiêu biểu của Team (Team Portfolio Section) | `P1` | MVP đã hiển thị dự án tiêu biểu bên trong hồ sơ từng thành viên; mục dự án cấp Team là nâng cấp nội dung ở Sprint sau. |
| **SRS-US-09** | Trang quản trị (Admin CMS) tự chỉnh sửa hồ sơ thành viên | `P2` | Cần thêm xác thực/phân quyền (Auth/RBAC) và upload ảnh; ở MVP cập nhật qua DB/seed data là đủ nhanh và an toàn. |

---

## 7. Out of Scope (Cắt rõ khỏi MVP)

- **Đăng nhập / Đăng ký cho khách truy cập:** Website mang tính công khai, không cần tài khoản khách.
- **Đa ngôn ngữ (i18n VI/EN động):** Chỉ tập trung 1 ngôn ngữ chuẩn ở MVP để tránh nhân đôi chi phí nội dung và kiểm thử.
- **Blog / Tin tức / Hệ thống tuyển dụng:** Không nằm trong mục tiêu giới thiệu team 4 thành viên.
- **Tích hợp thanh toán / Đặt lịch họp tự động (Calendly embed phức tạp):** Dời sang giai đoạn sau khi có nhu cầu thực tế.

---

## 8. Decided (Các quyết định đã chốt)

- **Số lượng & cơ cấu thành viên MVP:** Cố định 4 thành viên ứng với 4 vai trò `PM`, `BA`, `FE`, `BE` *(nguồn: `user-story-team-website.md`, Stakeholder)*.
- **Nguồn dữ liệu thành viên:** Lấy động từ Backend API, không hardcode cứng trên Frontend *(nguồn: `user-story-team-website.md`, AC4)*.
- **Q1 — Kênh liên hệ ở MVP (`✅ decided` bởi `NguyenThanh111`, 2026-11-30):** Hiển thị Gmail **`khacthanh040106@gmail.com`** (kèm liên kết `mailto:khacthanh040106@gmail.com` cùng các link GitHub/LinkedIn nếu có); không làm Contact Form ở MVP (`#8` giữ ở P1).
- **Q2 — Nội dung Dự án tiêu biểu (`✅ decided` bởi `NguyenThanh111`, 2026-11-30):** Lấy chính dự án **"Profile Website giới thiệu Team (PM, BA, FE, BE)"** làm dự án tiêu biểu của team và từng vai trò; mục Team Portfolio mở rộng (`#9`) giữ ở P1.
- **Q3 — Quản lý dữ liệu thành viên ở MVP (`✅ decided` bởi `NguyenThanh111`, 2026-11-30):** Sử dụng **dữ liệu mẫu (seed data)** dựa trên ngữ cảnh chính project này tại [`docs/product/team-members-seed.json`](./team-members-seed.json); trang Admin CMS (`#10`) giữ ở P2.
- **Q4 — Hình thức hiển thị chi tiết thành viên (`✅ decided` theo default MVP, 2026-11-30):** Dùng **Modal/Drawer** trên cùng trang để giữ nguyên trạng thái bộ lọc khi đóng (khớp AC của Issue `#5`).
- **Q5 — Fallback khi thiếu dữ liệu tùy chọn (`✅ decided` theo default MVP, 2026-11-30):** Ảnh đại diện `null`/lỗi fallback sang **avatar chữ cái đầu**; ẩn toàn bộ link liên hệ có giá trị `null`/rỗng (khớp AC của Issue `#4`, `#5`).

---

## 9. Open Questions & Assumptions (Batch tối đa 5 câu hỏi theo `/product-define`)

Các câu hỏi đã chốt được chuyển vào mục **Decided** ở trên; các câu hỏi còn lại ở trạng thái **❓ open** (chưa được xác nhận — mặc định chỉ là đề xuất):

| # | Câu hỏi cần chốt | Mặc định đề xuất (Default) | Người quyết định | Ảnh hưởng | Trạng thái |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Q1** | MVP có cần form gửi tin nhắn liên hệ trực tiếp trên web hay chỉ hiển thị link Email / LinkedIn / GitHub? | Hiển thị Gmail `khacthanh040106@gmail.com`; dời Contact Form sang P1 (`#8`). | Stakeholder / PM | `#5`, `#8` | ✅ decided (`NguyenThanh111`) |
| **Q2** | Dự án tiêu biểu lấy nội dung nào / có tách mục Team Portfolio ở MVP không? | Lấy **"Profile Website giới thiệu Team (PM, BA, FE, BE)"**; mục Team Portfolio riêng để P1 (`#9`). | Stakeholder / PM | `#2`, `#5`, `#9` | ✅ decided (`NguyenThanh111`) |
| **Q3** | Quản lý dữ liệu thành viên ở MVP dùng seed data hay Admin CMS? | Dùng seed data theo project tại `docs/product/team-members-seed.json`; Admin CMS để P2 (`#10`). | Stakeholder / PM | `#2`, `#10` | ✅ decided (`NguyenThanh111`) |
| **Q4** | Xem chi tiết thành viên nên mở dạng **Modal / Drawer** trên cùng trang hay điều hướng sang trang riêng (`/members/:id`)? | Dùng **Modal / Drawer** (giữ nguyên bộ lọc đang chọn khi đóng). | BA / FE | UX của `#5` | ✅ decided (default MVP) |
| **Q5** | Khi thiếu dữ liệu tùy chọn (ảnh đại diện, LinkedIn hoặc GitHub), giao diện xử lý thế nào? | Ảnh đại diện fallback sang avatar chữ cái đầu; ẩn link trống. | BA / FE | UI của `#4`, `#5` | ✅ decided (default MVP) |

---

## 10. Sprint Coordination & GitHub Issues / Project #3 Sync (Theo `/pm-sprint-delivery`)

- **Repository Issues:** https://github.com/NguyenThanh111/AI_Thuc_Chien/issues
- **GitHub Project #3:** https://github.com/users/NguyenThanh111/projects/3
- **Seed Data mẫu (BE):** [`docs/product/team-members-seed.json`](./team-members-seed.json)

### Critical Path (Đường găng MVP)
`#2 (BE API & Data Contract)` → `#4 (FE Team Cards + API)` → `#5 (Member Detail)` & `#6 (Role Filter)` → `#7 (Responsive + E2E Verify)`  
*(Nhánh song song: `#3 (Hero & About)` có thể làm song song ngay từ ngày đầu không bị chặn bởi `#2`.)*

### Bảng ánh xạ đồng bộ trên `NguyenThanh111/AI_Thuc_Chien` & GitHub Project #3

| Issue | Item Title | Status | Priority | Size | Role | Labels | Blocked by |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| `#1` | `[EPIC] SRS MVP — Website giới thiệu Team (PM, BA, FE, BE)` | `Done` | `P0` | `L` | PM / BA | `epic`, `sprint`, `product`, `size:L` | Umbrella (Parent của `#2`–`#7`) |
| `#2` | `[SRS-US-01] Backend API & Data Contract cho hồ sơ thành viên (BE)` | `Done` | `P0` | `M` | BE | `enhancement`, `product`, `phase-1-flow`, `size:M` | `none` (PR `#11`) |
| `#3` | `[SRS-US-02] Hiển thị tổng quan Team — Hero & About Section (FE)` | `Done` | `P0` | `S` | FE | `enhancement`, `product`, `phase-1-flow`, `needs-verification`, `size:S` | `none` (PR `#12`) |
| `#4` | `[SRS-US-03] Danh sách 4 thẻ thành viên & tải dữ liệu động từ API (FE)` | `Done` | `P0` | `M` | FE | `enhancement`, `product`, `phase-1-flow`, `needs-verification`, `size:M` | `#2` (PR `#13`) |
| `#5` | `[SRS-US-04] Xem hồ sơ chi tiết thành viên & kênh liên hệ (FE)` | `Done` | `P0` | `M` | FE | `enhancement`, `product`, `phase-1-flow`, `needs-verification`, `size:M` | `#2`, `#4` (PR `#14`) |
| `#6` | `[SRS-US-05] Bộ lọc thành viên theo vai trò — All/PM/BA/FE/BE (FE)` | `Done` | `P0` | `S` | FE / BE | `enhancement`, `product`, `phase-1-flow`, `needs-verification`, `size:S` | `#4` (PR `#15`) |
| `#7` | `[SRS-US-06] Tối ưu Responsive (Desktop/Mobile) & Kiểm chứng E2E MVP (FE/QA)` | `Done` | `P0` | `S` | FE / QA | `enhancement`, `product`, `phase-1-flow`, `needs-verification`, `size:S` | `#3`, `#4`, `#5`, `#6` (PR `#16`) |
| `#8` | `[SRS-US-07] [P1] Form gửi tin nhắn liên hệ trực tiếp` | `Todo` | `P1` | `M` | FE / BE | `enhancement`, `product`, `phase-2-optimize`, `size:M` | `none` (Sau MVP) |
| `#9` | `[SRS-US-08] [P1] Mục Dự án tiêu biểu của Team (Team Portfolio)` | `Todo` | `P1` | `M` | FE / BE | `enhancement`, `product`, `phase-2-optimize`, `size:M` | `none` (Sau MVP) |
| `#10` | `[SRS-US-09] [P2] Trang quản trị (Admin CMS) cập nhật hồ sơ thành viên` | `Todo` | `P2` | `L` | FE / BE | `enhancement`, `product`, `later-phase`, `size:L` | `#2` (Sau MVP) |
