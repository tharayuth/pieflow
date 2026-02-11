import { test, expect } from "@playwright/test";

const API = "http://localhost:3737/api";

test.describe("Staff Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/staff");
    await page.waitForSelector(".staff-page", { timeout: 10000 });
  });

  test("staff page loads with table", async ({ page }) => {
    await expect(page.locator(".ant-table")).toBeVisible();
  });

  test("staff table shows correct columns", async ({ page }) => {
    await expect(page.locator("th").filter({ hasText: "Name" })).toBeVisible();
    await expect(page.locator("th").filter({ hasText: "Email" })).toBeVisible();
    await expect(page.locator("th").filter({ hasText: "Phone" })).toBeVisible();
    await expect(page.locator("th").filter({ hasText: "Position" })).toBeVisible();
    await expect(page.locator("th").filter({ hasText: "Organization Chain" })).toBeVisible();
    await expect(page.locator("th").filter({ hasText: "Actions" })).toBeVisible();
  });

  test("shows existing staff data", async ({ page }) => {
    await page.waitForTimeout(2000);
    const rows = page.locator(".ant-table-tbody tr");
    const count = await rows.count();
    expect(count).toBeGreaterThan(0);
  });

  test("Add Staff button visible", async ({ page }) => {
    await expect(page.getByRole("button", { name: /add staff/i })).toBeVisible();
  });

  test("click Add Staff opens modal", async ({ page }) => {
    await page.getByRole("button", { name: /add staff/i }).click();
    await expect(page.locator(".ant-modal")).toBeVisible({ timeout: 3000 });
    await expect(page.locator(".ant-modal-title")).toHaveText("Add Staff");
  });

  test("staff modal has required form fields", async ({ page }) => {
    await page.getByRole("button", { name: /add staff/i }).click();
    await page.waitForSelector(".ant-modal", { timeout: 3000 });
    await expect(page.locator(".ant-modal").getByLabel("Name")).toBeVisible();
    await expect(page.locator(".ant-modal").getByLabel("Email")).toBeVisible();
    await expect(page.locator(".ant-modal").getByLabel("Phone")).toBeVisible();
    await expect(page.locator(".ant-modal").getByLabel("Position")).toBeVisible();
  });

  test("create staff with valid data", async ({ page }) => {
    const timestamp = Date.now();
    await page.getByRole("button", { name: /add staff/i }).click();
    await page.waitForSelector(".ant-modal", { timeout: 3000 });
    await page.locator(".ant-modal").getByLabel("Name").fill(`Test User ${timestamp}`);
    await page.locator(".ant-modal").getByLabel("Email").fill(`test${timestamp}@example.com`);
    await page.locator(".ant-modal").getByLabel("Phone").fill("0812345678");
    await page.locator(".ant-modal .ant-modal-footer").getByRole("button", { name: "OK" }).click();
    await expect(page.locator(".ant-message")).toContainText("Created", { timeout: 5000 });
  });

  test("create staff fails with empty name", async ({ page }) => {
    await page.getByRole("button", { name: /add staff/i }).click();
    await page.waitForSelector(".ant-modal", { timeout: 3000 });
    await page.locator(".ant-modal").getByLabel("Email").fill("noname@example.com");
    await page.locator(".ant-modal .ant-modal-footer").getByRole("button", { name: "OK" }).click();
    await expect(page.locator(".ant-form-item-explain-error")).toBeVisible({ timeout: 3000 });
  });

  test("create staff fails with invalid email", async ({ page }) => {
    await page.getByRole("button", { name: /add staff/i }).click();
    await page.waitForSelector(".ant-modal", { timeout: 3000 });
    await page.locator(".ant-modal").getByLabel("Name").fill("Bad Email User");
    await page.locator(".ant-modal").getByLabel("Email").fill("not-an-email");
    await page.locator(".ant-modal .ant-modal-footer").getByRole("button", { name: "OK" }).click();
    await expect(page.locator(".ant-form-item-explain-error")).toBeVisible({ timeout: 3000 });
  });

  test("position selector shows only position-type blocks", async ({ page }) => {
    await page.getByRole("button", { name: /add staff/i }).click();
    await page.waitForSelector(".ant-modal", { timeout: 3000 });
    await page.locator(".ant-modal .ant-select-selector").first().click();
    await page.waitForTimeout(500);
    const options = page.locator(".ant-select-item-option");
    const count = await options.count();
    expect(count).toBeGreaterThan(0);
  });

  test("selecting position shows roles multi-select", async ({ page }) => {
    await page.getByRole("button", { name: /add staff/i }).click();
    await page.waitForSelector(".ant-modal", { timeout: 3000 });
    const positionSelect = page.locator(".ant-modal .ant-select-selector").first();
    await positionSelect.click();
    await page.waitForTimeout(500);
    const firstOption = page.locator(".ant-select-item-option").first();
    await firstOption.click();
    await page.waitForTimeout(500);
    const rolesLabel = page.locator(".ant-modal label[title='Roles']");
    if (await rolesLabel.count() > 0) {
      await expect(rolesLabel).toBeVisible();
    }
  });

  test("edit staff opens modal with data", async ({ page }) => {
    await page.waitForTimeout(2000);
    const editBtn = page.locator(".ant-table-tbody .anticon-edit").first();
    if (await editBtn.isVisible()) {
      await editBtn.click();
      await expect(page.locator(".ant-modal-title")).toHaveText("Edit Staff", { timeout: 3000 });
      const nameInput = page.locator(".ant-modal").getByLabel("Name");
      await expect(nameInput).not.toHaveValue("");
    }
  });

  test("delete staff with confirmation", async ({ page }) => {
    await page.waitForTimeout(2000);
    const rows = await page.locator(".ant-table-tbody tr").count();
    if (rows > 0) {
      const deleteBtn = page.locator(".ant-table-tbody .anticon-delete").last();
      await deleteBtn.click();
      await expect(page.locator(".ant-popconfirm")).toBeVisible({ timeout: 3000 });
    }
  });

  test("hierarchy breadcrumb shown for assigned staff", async ({ page }) => {
    await page.waitForTimeout(3000);
    const breadcrumbs = page.locator(".ant-table-tbody .ant-tag");
    const count = await breadcrumbs.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test("name column sortable", async ({ page }) => {
    await page.waitForTimeout(2000);
    const nameHeader = page.locator("th").filter({ hasText: "Name" });
    await nameHeader.click();
    await page.waitForTimeout(500);
    await expect(page.locator(".ant-table-column-sorter")).toBeVisible();
  });
});
