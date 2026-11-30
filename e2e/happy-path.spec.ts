import { mkdirSync } from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

const RUN_ID = process.env.E2E_RUN_ID ?? "20261130-mvp";
const SCREENSHOT_ROOT = path.join(process.cwd(), "e2e", "screenshots", RUN_ID);

function screenshotPath(flow: string, filename: string): string {
  const dir = path.join(SCREENSHOT_ROOT, flow);
  mkdirSync(dir, { recursive: true });
  return path.join(dir, filename);
}

async function assertNoHorizontalOverflow(page: Page) {
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
}

test.describe("MVP Happy Path & Responsive Verification (#7)", () => {
  test("Desktop (1280x800): Hero CTA -> 4 API cards -> Role Filter -> Member Detail Modal -> Close", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    // Step 1: Hero & About above the fold
    await expect(
      page.getByRole("heading", { level: 1, name: /AI Thực Chiến Team/i }),
    ).toBeVisible();
    const cta = page.getByRole("link", { name: /Khám phá đội ngũ/i });
    await expect(cta).toBeVisible();
    await assertNoHorizontalOverflow(page);
    await page.screenshot({
      path: screenshotPath("desktop-happy-path", "01-hero-landing.png"),
    });

    // Step 2: Click CTA & verify 4 dynamic member cards in 4-column desktop grid
    await cta.click();
    await page.locator("#team").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await expect(page.getByTestId("member-card-pm")).toBeVisible();
    await expect(page.getByTestId("member-card-ba")).toBeVisible();
    await expect(page.getByTestId("member-card-fe")).toBeVisible();
    await expect(page.getByTestId("member-card-be")).toBeVisible();

    const cardBoxes = await Promise.all([
      page.getByTestId("member-card-pm").boundingBox(),
      page.getByTestId("member-card-ba").boundingBox(),
      page.getByTestId("member-card-fe").boundingBox(),
      page.getByTestId("member-card-be").boundingBox(),
    ]);
    for (const box of cardBoxes) {
      expect(box).not.toBeNull();
    }
    // All 4 cards align on one row on 1280px desktop and share equal height
    const firstY = cardBoxes[0]!.y;
    const firstHeight = cardBoxes[0]!.height;
    for (const box of cardBoxes) {
      expect(Math.abs(box!.y - firstY)).toBeLessThanOrEqual(2);
      expect(Math.abs(box!.height - firstHeight)).toBeLessThanOrEqual(2);
    }
    await assertNoHorizontalOverflow(page);
    await page.screenshot({
      path: screenshotPath("desktop-happy-path", "02-team-grid-all.png"),
    });

    // Step 3: Role filter (PM -> BA -> FE -> BE -> All)
    for (const role of ["PM", "BA", "FE", "BE"] as const) {
      const btn = page.getByRole("button", { name: role, exact: true });
      await btn.click();
      await expect(btn).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator('[data-testid^="member-card-"]')).toHaveCount(1);
      await expect(
        page.getByTestId(`member-card-${role.toLowerCase()}`),
      ).toBeVisible();
    }

    await page.getByRole("button", { name: "FE", exact: true }).click();
    await expect(page.getByTestId("member-card-fe")).toBeVisible();
    await page.screenshot({
      path: screenshotPath("desktop-happy-path", "03-role-filter-fe.png"),
    });

    // Step 4: Open Member Detail Modal & verify full info + safe contacts
    await page
      .getByTestId("member-card-fe")
      .getByRole("button", { name: /Xem chi tiết/i })
      .click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Lê Hoàng Nam")).toBeVisible();
    await expect(
      dialog.getByText("Profile Website giới thiệu Team (PM, BA, FE, BE)"),
    ).toBeVisible();
    await expect(
      dialog.getByRole("link", { name: /khacthanh040106@gmail.com/i }),
    ).toHaveAttribute("href", "mailto:khacthanh040106@gmail.com");
    await page.screenshot({
      path: screenshotPath("desktop-happy-path", "04-member-detail-modal.png"),
    });

    // Step 5: Close modal via Escape & reset filter to All
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await page.getByRole("button", { name: "All", exact: true }).click();
    await expect(page.locator('[data-testid^="member-card-"]')).toHaveCount(4);
    await page.screenshot({
      path: screenshotPath("desktop-happy-path", "05-modal-closed-all.png"),
    });
  });

  test("Tablet (768x1024): 2-column grid with zero horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");

    await expect(page.getByTestId("member-card-pm")).toBeVisible();
    await expect(page.getByTestId("member-card-be")).toBeVisible();

    const pmBox = await page.getByTestId("member-card-pm").boundingBox();
    const baBox = await page.getByTestId("member-card-ba").boundingBox();
    const feBox = await page.getByTestId("member-card-fe").boundingBox();
    expect(pmBox).not.toBeNull();
    expect(baBox).not.toBeNull();
    expect(feBox).not.toBeNull();
    // PM & BA share row 1; FE starts row 2
    expect(Math.abs(pmBox!.y - baBox!.y)).toBeLessThanOrEqual(2);
    expect(feBox!.y).toBeGreaterThan(pmBox!.y + 50);

    await assertNoHorizontalOverflow(page);
    await page.getByTestId("member-card-pm").scrollIntoViewIfNeeded();
    await page.screenshot({
      path: screenshotPath("tablet-responsive", "01-tablet-2col-grid.png"),
    });
  });

  test("Mobile (375x812): 1-column stack, filter, detail modal, zero horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1, name: /AI Thực Chiến Team/i }),
    ).toBeVisible();
    await assertNoHorizontalOverflow(page);
    await page.screenshot({
      path: screenshotPath("mobile-happy-path", "01-mobile-hero.png"),
    });

    await page.getByRole("link", { name: /Khám phá đội ngũ/i }).click();
    await page.locator("#team").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await expect(page.getByTestId("member-card-pm")).toBeVisible();
    await expect(page.getByTestId("member-card-ba")).toBeVisible();

    const pmBox = await page.getByTestId("member-card-pm").boundingBox();
    const baBox = await page.getByTestId("member-card-ba").boundingBox();
    expect(pmBox).not.toBeNull();
    expect(baBox).not.toBeNull();
    // Vertical 1-column stack
    expect(baBox!.y).toBeGreaterThan(pmBox!.y + 50);
    await assertNoHorizontalOverflow(page);
    await page.screenshot({
      path: screenshotPath("mobile-happy-path", "02-mobile-1col-cards.png"),
    });

    await page.getByRole("button", { name: "PM", exact: true }).click();
    await expect(page.locator('[data-testid^="member-card-"]')).toHaveCount(1);
    await page
      .getByTestId("member-card-pm")
      .getByRole("button", { name: /Xem chi tiết/i })
      .click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Nguyễn Khắc Thành")).toBeVisible();
    await assertNoHorizontalOverflow(page);
    await page.screenshot({
      path: screenshotPath("mobile-happy-path", "03-mobile-detail-modal.png"),
    });

    await dialog.getByRole("button", { name: /Đóng hồ sơ/i }).click();
    await expect(dialog).toBeHidden();
  });
});
