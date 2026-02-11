import { test, expect } from "@playwright/test";

test.describe("Navigation & Sidebar", () => {
  test("default route redirects to /flow-editor", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/flow-editor/);
  });

  test("sidebar shows all menu items", async ({ page }) => {
    await page.goto("/org-chart");
    await expect(page.locator(".ant-menu-item").filter({ hasText: "Org Chart" })).toBeVisible();
    await expect(page.locator(".ant-menu-item").filter({ hasText: "Staff" })).toBeVisible();
    await expect(page.locator(".ant-menu-item").filter({ hasText: "Forms" })).toBeVisible();
    await expect(page.locator(".ant-menu-item").filter({ hasText: "Flow Editor" })).toBeVisible();
  });

  test("navigate between pages via sidebar", async ({ page }) => {
    await page.goto("/org-chart");
    await page.locator(".ant-menu-item").filter({ hasText: "Staff" }).click();
    await expect(page).toHaveURL(/staff/);
    await page.locator(".ant-menu-item").filter({ hasText: "Flow Editor" }).click();
    await expect(page).toHaveURL(/flow-editor/);
    await page.locator(".ant-menu-item").filter({ hasText: "Org Chart" }).click();
    await expect(page).toHaveURL(/org-chart/);
  });

  test("sidebar collapse/expand", async ({ page }) => {
    await page.goto("/org-chart");
    const sidebar = page.locator(".sidebar");
    await expect(sidebar).toHaveCSS("width", "200px");
    await page.locator(".sidebar-toggle").click();
    await expect(sidebar).toHaveCSS("width", "60px");
    await page.locator(".sidebar-toggle").click();
    await expect(sidebar).toHaveCSS("width", "200px");
  });
});
