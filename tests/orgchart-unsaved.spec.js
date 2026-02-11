import { test, expect } from "@playwright/test";

test.describe("OrgChart Unsaved Changes Guard", () => {
  test("navigating away with unsaved changes shows confirmation", async ({ page }) => {
    await page.goto("/org-chart");
    await page.waitForSelector(".react-flow__renderer", { timeout: 10000 });
    await page.waitForTimeout(1000);
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(1000);
    const saveBtn = page.getByRole("button", { name: /save/i });
    await expect(saveBtn).toHaveClass(/ant-btn-dangerous/, { timeout: 3000 });
    await page.locator(".ant-menu-item").filter({ hasText: "Staff" }).click();
    await expect(page.locator(".ant-modal-confirm")).toBeVisible({ timeout: 5000 });
    await expect(page.locator(".ant-modal-confirm")).toContainText("Unsaved Changes");
  });

  test("clicking Stay keeps user on OrgChart", async ({ page }) => {
    await page.goto("/org-chart");
    await page.waitForSelector(".react-flow__renderer", { timeout: 10000 });
    await page.waitForTimeout(1000);
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(1000);
    await page.locator(".ant-menu-item").filter({ hasText: "Staff" }).click();
    await page.waitForSelector(".ant-modal-confirm", { timeout: 5000 });
    await page.locator(".ant-modal-confirm").getByRole("button", { name: "Stay" }).click();
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/org-chart/);
  });

  test("clicking Leave navigates away", async ({ page }) => {
    await page.goto("/org-chart");
    await page.waitForSelector(".react-flow__renderer", { timeout: 10000 });
    await page.waitForTimeout(1000);
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(1000);
    await page.locator(".ant-menu-item").filter({ hasText: "Staff" }).click();
    await page.waitForSelector(".ant-modal-confirm", { timeout: 5000 });
    await page.locator(".ant-modal-confirm").getByRole("button", { name: "Leave" }).click();
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/staff/);
  });

  test("no warning after saving", async ({ page }) => {
    await page.goto("/org-chart");
    await page.waitForSelector(".react-flow__renderer", { timeout: 10000 });
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(500);
    await page.getByRole("button", { name: /save/i }).click();
    await page.waitForTimeout(1000);
    await page.locator(".ant-menu-item").filter({ hasText: "Staff" }).click();
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/staff/);
  });
});
