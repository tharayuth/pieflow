import { test, expect } from "@playwright/test";

const API = "http://localhost:3737/api";
let testFormId;

test.describe("Forms API", () => {
  test("POST /api/forms creates a form", async ({ request }) => {
    const res = await request.post(`${API}/forms`, {
      data: { name: "API Test Form", description: "Created by test" },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.name).toBe("API Test Form");
    expect(body.id).toBeTruthy();
    testFormId = body.id;
  });

  test("GET /api/forms returns list", async ({ request }) => {
    const res = await request.get(`${API}/forms`);
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });

  test("GET /api/forms/:id returns single form", async ({ request }) => {
    const create = await request.post(`${API}/forms`, {
      data: { name: "Get Test" },
    });
    const { id } = await create.json();
    const res = await request.get(`${API}/forms/${id}`);
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.name).toBe("Get Test");
    await request.delete(`${API}/forms/${id}`);
  });

  test("PATCH /api/forms/:id updates a form", async ({ request }) => {
    const create = await request.post(`${API}/forms`, {
      data: { name: "Patch Test" },
    });
    const { id } = await create.json();
    const res = await request.patch(`${API}/forms/${id}`, {
      data: { name: "Patched", description: "Updated" },
    });
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.name).toBe("Patched");
    expect(body.description).toBe("Updated");
    await request.delete(`${API}/forms/${id}`);
  });

  test("DELETE /api/forms/:id deletes a form", async ({ request }) => {
    const create = await request.post(`${API}/forms`, {
      data: { name: "Delete Test" },
    });
    const { id } = await create.json();
    const res = await request.delete(`${API}/forms/${id}`);
    expect(res.status()).toBe(204);
    const get = await request.get(`${API}/forms/${id}`);
    expect(get.status()).toBe(404);
  });
});

test.describe("Forms Page", () => {
  test("loads forms table", async ({ page }) => {
    await page.goto("/forms");
    await expect(page.locator(".forms-page")).toBeVisible();
    await expect(page.locator(".ant-table")).toBeVisible();
  });

  test("table has correct columns", async ({ page }) => {
    await page.goto("/forms");
    await expect(page.locator("th").filter({ hasText: "Name" })).toBeVisible();
    await expect(page.locator("th").filter({ hasText: "Description" })).toBeVisible();
    await expect(page.locator("th").filter({ hasText: "Created" })).toBeVisible();
    await expect(page.locator("th").filter({ hasText: "Updated" })).toBeVisible();
    await expect(page.locator("th").filter({ hasText: "Actions" })).toBeVisible();
  });

  test("Add Form button is visible", async ({ page }) => {
    await page.goto("/forms");
    await expect(page.getByRole("button", { name: /add form/i })).toBeVisible();
  });

  test("clicking Add Form opens modal", async ({ page }) => {
    await page.goto("/forms");
    await page.getByRole("button", { name: /add form/i }).click();
    await expect(page.locator(".ant-modal")).toBeVisible();
    await expect(page.locator(".ant-modal-title").filter({ hasText: "New Form" })).toBeVisible();
  });

  test("create form and navigate to builder", async ({ page }) => {
    await page.goto("/forms");
    await page.getByRole("button", { name: /add form/i }).click();
    await page.locator("#name").fill("E2E Test Form");
    await page.locator(".ant-modal .ant-btn-primary").click();
    await page.waitForURL(/\/forms\/.+/);
    await expect(page).toHaveURL(/\/forms\/.+/);
  });

  test("name column is sortable", async ({ page }) => {
    await page.goto("/forms");
    const nameHeader = page.locator("th").filter({ hasText: "Name" });
    await expect(nameHeader.locator(".ant-table-column-sorter")).toBeVisible();
  });
});

test.describe("Forms Edit/Delete", () => {
  let formId;

  test.beforeEach(async ({ request }) => {
    const res = await request.post(`${API}/forms`, {
      data: { name: "Edit Delete Test", description: "For testing" },
    });
    const body = await res.json();
    formId = body.id;
  });

  test.afterEach(async ({ request }) => {
    try { await request.delete(`${API}/forms/${formId}`); } catch {}
  });

  test("edit form via modal", async ({ page }) => {
    await page.goto("/forms");
    await page.locator(`button[title="Edit"]`).first().click();
    await expect(page.locator(".ant-modal-title").filter({ hasText: "Edit Form" })).toBeVisible();
  });

  test("delete form with confirm", async ({ page }) => {
    await page.goto("/forms");
    await page.locator(".ant-table-row").first().waitFor();
    const count = await page.locator(".ant-table-row").count();
    await page.locator(`button[title="Delete"]`).first().click();
    await page.locator(".ant-popconfirm .ant-btn-primary").click();
    await expect(page.locator(".ant-table-row")).toHaveCount(count - 1, { timeout: 10000 });
  });

  test("open builder via action button", async ({ page }) => {
    await page.goto("/forms");
    await page.locator(`button[title="Open Builder"]`).first().click();
    await page.waitForURL(/\/forms\/.+/);
    await expect(page.locator(".form-builder-page")).toBeVisible();
  });
});

test.describe("Form Builder", () => {
  let formId;

  test.beforeAll(async ({ request }) => {
    const res = await request.post(`${API}/forms`, {
      data: { name: "Builder Test Form" },
    });
    const body = await res.json();
    formId = body.id;
  });

  test.afterAll(async ({ request }) => {
    try { await request.delete(`${API}/forms/${formId}`); } catch {}
  });

  test("loads toolbar with form name", async ({ page }) => {
    await page.goto(`/forms/${formId}`);
    await expect(page.locator(".form-builder-toolbar")).toBeVisible();
    await expect(page.locator(".form-name")).toContainText("Builder Test Form");
  });

  test("back button navigates to forms list", async ({ page }) => {
    await page.goto(`/forms/${formId}`);
    await page.getByRole("button", { name: /back/i }).click();
    await expect(page).toHaveURL(/\/forms$/);
  });

  test("save and preview buttons are visible", async ({ page }) => {
    await page.goto(`/forms/${formId}`);
    await expect(page.getByRole("button", { name: /save/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /preview/i })).toBeVisible();
  });

  test("editor container renders", async ({ page }) => {
    await page.goto(`/forms/${formId}`);
    await page.waitForTimeout(2000);
    await expect(page.locator(".form-builder-canvas")).toBeVisible();
  });

  test("preview opens modal", async ({ page }) => {
    await page.goto(`/forms/${formId}`);
    await page.waitForTimeout(2000);
    await page.locator(".form-builder-toolbar").getByRole("button", { name: /preview/i }).click();
    await expect(page.locator(".ant-modal")).toBeVisible();
    await expect(page.locator(".ant-modal-title").filter({ hasText: "Form Preview" })).toBeVisible();
  });
});
