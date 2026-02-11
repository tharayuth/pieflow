import { test, expect } from "@playwright/test";

const API = "http://localhost:3737/api";

test.describe("OrgChart Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/org-chart");
    await page.waitForSelector(".react-flow__renderer", { timeout: 10000 });
  });

  test("auto-loads org chart on page open", async ({ page }) => {
    const nodes = page.locator(".react-flow__node");
    await expect(nodes.first()).toBeVisible({ timeout: 5000 });
    const count = await nodes.count();
    expect(count).toBeGreaterThan(0);
  });

  test("displays toolbar with Add Block, Undo, Redo, Save buttons", async ({ page }) => {
    await expect(page.getByRole("button", { name: /add block/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /undo/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /redo/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /save/i })).toBeVisible();
  });

  test("undo/redo buttons initially disabled", async ({ page }) => {
    await expect(page.locator("button[title='Undo (Ctrl+Z)']")).toBeDisabled();
    await expect(page.locator("button[title='Redo (Ctrl+Y)']")).toBeDisabled();
  });

  test("add block creates a new node", async ({ page }) => {
    await page.locator(".react-flow__node").first().waitFor({ timeout: 5000 });
    const before = await page.locator(".react-flow__node").count();
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(500);
    const after = await page.locator(".react-flow__node").count();
    expect(after).toBe(before + 1);
  });

  test("add block makes save dirty", async ({ page }) => {
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(500);
    const saveBtn = page.getByRole("button", { name: /save/i });
    await expect(saveBtn).toHaveClass(/ant-btn-dangerous/);
  });

  test("undo reverts add block", async ({ page }) => {
    await page.locator(".react-flow__node").first().waitFor({ timeout: 5000 });
    const before = await page.locator(".react-flow__node").count();
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(500);
    expect(await page.locator(".react-flow__node").count()).toBe(before + 1);
    await page.locator("button[title='Undo (Ctrl+Z)']").click();
    await page.waitForTimeout(500);
    expect(await page.locator(".react-flow__node").count()).toBe(before);
  });

  test("redo restores undone action", async ({ page }) => {
    await page.locator(".react-flow__node").first().waitFor({ timeout: 5000 });
    const before = await page.locator(".react-flow__node").count();
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(500);
    await page.locator("button[title='Undo (Ctrl+Z)']").click();
    await page.waitForTimeout(500);
    expect(await page.locator(".react-flow__node").count()).toBe(before);
    await page.locator("button[title='Redo (Ctrl+Y)']").click();
    await page.waitForTimeout(500);
    expect(await page.locator(".react-flow__node").count()).toBe(before + 1);
  });

  test("Ctrl+Z triggers undo", async ({ page }) => {
    await page.locator(".react-flow__node").first().waitFor({ timeout: 5000 });
    const before = await page.locator(".react-flow__node").count();
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(500);
    await page.keyboard.press("Control+z");
    await page.waitForTimeout(500);
    expect(await page.locator(".react-flow__node").count()).toBe(before);
  });

  test("double-click node opens edit modal", async ({ page }) => {
    const node = page.locator(".react-flow__node").first();
    await node.dblclick();
    await expect(page.locator(".ant-modal")).toBeVisible({ timeout: 3000 });
    await expect(page.locator(".ant-modal-title")).toHaveText("Edit Block");
  });

  test("edit block name in modal", async ({ page }) => {
    const node = page.locator(".react-flow__node").first();
    await node.dblclick();
    await page.waitForSelector(".ant-modal", { timeout: 3000 });
    const nameInput = page.locator(".ant-modal input#name");
    await nameInput.clear();
    await nameInput.fill("Test Block Name");
    await page.locator(".ant-modal").getByRole("button", { name: "Save" }).click();
    await page.waitForTimeout(500);
    await expect(page.locator(".react-flow__node").first()).toContainText("Test Block Name");
  });

  test("block modal shows type selector with 4 options", async ({ page }) => {
    const node = page.locator(".react-flow__node").first();
    await node.dblclick();
    await page.waitForSelector(".ant-modal", { timeout: 3000 });
    await page.locator(".ant-modal .ant-select-selector").click();
    const options = page.locator(".ant-select-item-option");
    await expect(options).toHaveCount(4);
  });

  test("position type shows roles section", async ({ page }) => {
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(500);
    const newNode = page.locator(".react-flow__node").last();
    await newNode.dblclick();
    await page.waitForSelector(".ant-modal", { timeout: 3000 });
    await page.locator(".ant-modal .ant-select-selector").click();
    await page.locator(".ant-select-item-option[title='Position']").click();
    await expect(page.locator(".ant-modal").getByText("Roles")).toBeVisible();
  });

  test("save button saves to server", async ({ page }) => {
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(300);
    const saveBtn = page.getByRole("button", { name: /save/i });
    await saveBtn.click();
    await expect(page.locator(".ant-message")).toContainText("Saved", { timeout: 5000 });
  });

  test("save resets dirty state", async ({ page }) => {
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(300);
    const saveBtn = page.getByRole("button", { name: /save/i });
    await expect(saveBtn).toHaveClass(/ant-btn-dangerous/);
    await saveBtn.click();
    await page.waitForTimeout(1000);
    await expect(saveBtn).not.toHaveClass(/ant-btn-dangerous/);
  });

  test("ReactFlow controls visible", async ({ page }) => {
    await expect(page.locator(".react-flow__controls")).toBeVisible();
  });

  test("minimap visible", async ({ page }) => {
    await expect(page.locator(".react-flow__minimap")).toBeVisible();
  });

  test("delete block via modal", async ({ page }) => {
    await page.getByRole("button", { name: /add block/i }).click();
    await page.waitForTimeout(500);
    const count = await page.locator(".react-flow__node").count();
    const lastNode = page.locator(".react-flow__node").last();
    await lastNode.dblclick();
    await page.waitForSelector(".ant-modal", { timeout: 3000 });
    await page.locator(".ant-modal").getByRole("button", { name: "Delete" }).click();
    await page.locator(".ant-popconfirm").getByRole("button", { name: "Yes" }).click();
    await page.waitForTimeout(500);
    expect(await page.locator(".react-flow__node").count()).toBe(count - 1);
  });
});
