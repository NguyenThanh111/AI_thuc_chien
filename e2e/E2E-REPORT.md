# E2E Happy-Path Test Report

**Date:** 2026-11-30  
**App:** AI Thực Chiến Team Website @ `http://127.0.0.1:3100`  
**Environment:** Local Next.js production server (`npx next start -p 3100 -H 127.0.0.1`, fallback: Containarium runtime not connected in local workstation)  
**Launch command:** `npm run build && npm run test:e2e`  
**Tool:** Playwright `1.52+` (Chromium)  
**Run artifacts:** `e2e/screenshots/20261130-mvp/`  
**Scope:** Happy path & Responsive verification (`1280×800`, `768×1024`, `375×812`) — edge cases covered by Vitest unit/contract/component suites (`tests/`).

---

## Summary

| Flow | Viewport | Result | Steps | Screenshots |
| :--- | :---: | :---: | :---: | :---: |
| Desktop Happy Path (Hero CTA → 4 API Cards → Role Filter → Detail Modal → Esc Close) | `1280×800` | ✅ PASS | 5 | 5 |
| Tablet Responsive 2-Column Grid | `768×1024` | ✅ PASS | 1 | 1 |
| Mobile Happy Path (1-Column Stack → Filter → Detail Modal → Close) | `375×812` | ✅ PASS | 3 | 3 |

---

## Flow 1: Desktop Happy Path (`1280×800`)

**Sample data:** `data/team-members-seed.json` (seed data chốt theo SRS Q1/Q2/Q3)

| # | Step | Expected | Observed | Screenshot |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Mở `/` trên Desktop `1280×800` | Hiển thị tên team, slogan, mô tả, nút CTA `Khám phá đội ngũ` above-the-fold, không overflow ngang | Đầy đủ nội dung Hero & 4 trụ cột `PM/BA/FE/BE`, `scrollWidth <= innerWidth` | ![](screenshots/20261130-mvp/desktop-happy-path/01-hero-landing.png) |
| 2 | Bấm CTA `Khám phá đội ngũ` | Cuộn mượt tới `#team`, tải động 4 thẻ từ `/api/members`, xếp lưới 4 cột bằng chiều cao | 4 thẻ (`PM`, `BA`, `FE`, `BE`) xếp 1 hàng 4 cột, chênh lệch chiều cao ≤ 2px | ![](screenshots/20261130-mvp/desktop-happy-path/02-team-grid-all.png) |
| 3 | Lần lượt chọn `PM` → `BA` → `FE` → `BE` rồi chọn `FE` | Chỉ hiển thị đúng vai trò tương ứng, nút đang chọn có `aria-pressed="true"` | Khớp 100% vai trò và số thẻ cho cả 4 nút lọc | ![](screenshots/20261130-mvp/desktop-happy-path/03-role-filter-fe.png) |
| 4 | Nhấn **Xem chi tiết** trên thẻ `FE` (`Lê Hoàng Nam`) | Gọi `GET /api/members/member-fe`, mở Modal hiển thị kinh nghiệm, dự án tiêu biểu và `mailto:khacthanh040106@gmail.com` | Modal hiển thị đầy đủ kinh nghiệm, dự án `Profile Website giới thiệu Team (PM, BA, FE, BE)`, email & GitHub; ẩn link trống | ![](screenshots/20261130-mvp/desktop-happy-path/04-member-detail-modal.png) |
| 5 | Nhấn `Esc` đóng Modal và bấm `All` | Modal đóng mượt, danh sách hiển thị lại đủ 4 thành viên | Modal ẩn hoàn toàn, lưới hiển thị lại 4 thẻ | ![](screenshots/20261130-mvp/desktop-happy-path/05-modal-closed-all.png) |

---

## Flow 2: Tablet Responsive (`768×1024`)

| # | Step | Expected | Observed | Screenshot |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Mở `/` và cuộn tới `#team` ở `768×1024` | Hiển thị lưới 2 cột cân đối (`PM` + `BA` hàng 1, `FE` + `BE` hàng 2), không overflow ngang | Lưới 2 cột cân đối, `scrollWidth <= innerWidth` | ![](screenshots/20261130-mvp/tablet-responsive/01-tablet-2col-grid.png) |

---

## Flow 3: Mobile Happy Path (`375×812`)

| # | Step | Expected | Observed | Screenshot |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Mở `/` ở `375×812` | Hero + CTA rõ ràng, không phát sinh cuộn ngang | Nội dung gọn trong 375px, `scrollWidth <= innerWidth` | ![](screenshots/20261130-mvp/mobile-happy-path/01-mobile-hero.png) |
| 2 | Cuộn xuống `#team` | Thẻ thành viên xếp 1 cột dọc, thanh lọc vai trò dễ bấm | Thẻ xếp dọc 1 cột (`BA` nằm dưới `PM`), không overflow ngang | ![](screenshots/20261130-mvp/mobile-happy-path/02-mobile-1col-cards.png) |
| 3 | Lọc `PM`, mở **Xem chi tiết** và đóng bằng nút Đóng | Modal vừa khung màn hình mobile, hiển thị đủ thông tin `Nguyễn Khắc Thành` và đóng sạch | Modal vừa khung mobile, đóng sạch khi bấm nút Đóng | ![](screenshots/20261130-mvp/mobile-happy-path/03-mobile-detail-modal.png) |

---

## Test data cleanup

Ứng dụng MVP chỉ thực hiện thao tác đọc (`GET /api/team`, `GET /api/members`, `GET /api/members/:id`) từ seed data tĩnh, không phát sinh bản ghi ghi mới.

### Residual test data
- none

## Observations (noted & resolved during pass)
- Lần chạy đầu phát hiện `tailwind.config.ts` thiếu đường dẫn `./src/lib/**/*.{js,ts,jsx,tsx,mdx}` khiến màu gradient avatar bị purge và tên dài ở lưới 4 cột desktop bị `truncate`. Cả hai đã được sửa trực tiếp trên nhánh `#7` và kiểm chứng lại qua lần chạy E2E xanh (3/3 pass).

## Not covered (covered in Vitest unit/component suites)
- Edge cases (`role` không hợp lệ `400`, ID không tồn tại `404`, lỗi mạng 5xx + Retry, kết quả lọc rỗng empty-state) được khóa bởi 22 bài test tự động trong `tests/`.
