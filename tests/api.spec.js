import { test, expect } from "@playwright/test";

const API = "http://localhost:3737/api";

test.describe("Backend API", () => {
  test("health check", async ({ request }) => {
    const res = await request.get(`${API}/health`);
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.status).toBe("ok");
  });

  test.describe("OrgChart API", () => {
    test("GET /orgchart returns chart data", async ({ request }) => {
      const res = await request.get(`${API}/orgchart`);
      expect(res.ok()).toBeTruthy();
      const body = await res.json();
      expect(body).toHaveProperty("nodes");
      expect(body).toHaveProperty("edges");
      expect(Array.isArray(body.nodes)).toBeTruthy();
      expect(Array.isArray(body.edges)).toBeTruthy();
    });

    test("PUT /orgchart saves and returns updated chart", async ({ request }) => {
      const getRes = await request.get(`${API}/orgchart`);
      const original = await getRes.json();
      const testNode = {
        id: "test-node-api",
        type: "blockNode",
        position: { x: 100, y: 100 },
        data: { name: "API Test", type: "department", roles: [] },
      };
      const res = await request.put(`${API}/orgchart`, {
        data: {
          nodes: [...original.nodes, testNode],
          edges: original.edges,
        },
      });
      expect(res.ok()).toBeTruthy();
      const saved = await res.json();
      expect(saved.nodes).toContainEqual(expect.objectContaining({ id: "test-node-api" }));
      // cleanup: restore original
      await request.put(`${API}/orgchart`, {
        data: { nodes: original.nodes, edges: original.edges },
      });
    });
  });

  test.describe("Roles API", () => {
    test("GET /roles returns array", async ({ request }) => {
      const res = await request.get(`${API}/roles`);
      expect(res.ok()).toBeTruthy();
      const body = await res.json();
      expect(Array.isArray(body)).toBeTruthy();
    });

    test("POST /roles creates role", async ({ request }) => {
      const name = `TestRole_${Date.now()}`;
      const res = await request.post(`${API}/roles`, { data: { name } });
      expect(res.ok()).toBeTruthy();
      const role = await res.json();
      expect(role.name).toBe(name);
      // cleanup
      await request.delete(`${API}/roles/${role.id}`);
    });

    test("POST /roles idempotent for existing role", async ({ request }) => {
      const name = `IdempRole_${Date.now()}`;
      const res1 = await request.post(`${API}/roles`, { data: { name } });
      const role1 = await res1.json();
      const res2 = await request.post(`${API}/roles`, { data: { name } });
      const role2 = await res2.json();
      expect(role1.id).toBe(role2.id);
      await request.delete(`${API}/roles/${role1.id}`);
    });

    test("DELETE /roles/:id removes role", async ({ request }) => {
      const name = `DelRole_${Date.now()}`;
      const createRes = await request.post(`${API}/roles`, { data: { name } });
      const role = await createRes.json();
      const delRes = await request.delete(`${API}/roles/${role.id}`);
      expect(delRes.ok()).toBeTruthy();
    });
  });

  test.describe("Staff API", () => {
    let testStaffId;

    test("GET /staff returns array", async ({ request }) => {
      const res = await request.get(`${API}/staff`);
      expect(res.ok()).toBeTruthy();
      const body = await res.json();
      expect(Array.isArray(body)).toBeTruthy();
    });

    test("POST /staff creates staff", async ({ request }) => {
      const ts = Date.now();
      const res = await request.post(`${API}/staff`, {
        data: { name: `API Staff ${ts}`, email: `apistaff${ts}@test.com` },
      });
      expect(res.ok()).toBeTruthy();
      const staff = await res.json();
      expect(staff.name).toBe(`API Staff ${ts}`);
      expect(staff.email).toBe(`apistaff${ts}@test.com`);
      testStaffId = staff.id;
    });

    test("PATCH /staff/:id updates staff", async ({ request }) => {
      const ts = Date.now();
      const createRes = await request.post(`${API}/staff`, {
        data: { name: `Patch Test ${ts}`, email: `patch${ts}@test.com` },
      });
      const staff = await createRes.json();
      const res = await request.patch(`${API}/staff/${staff.id}`, {
        data: { name: "Updated Name", phone: "0999999999" },
      });
      expect(res.ok()).toBeTruthy();
      const updated = await res.json();
      expect(updated.name).toBe("Updated Name");
      expect(updated.phone).toBe("0999999999");
      await request.delete(`${API}/staff/${staff.id}`);
    });

    test("DELETE /staff/:id removes staff", async ({ request }) => {
      const ts = Date.now();
      const createRes = await request.post(`${API}/staff`, {
        data: { name: `Del Staff ${ts}`, email: `del${ts}@test.com` },
      });
      const staff = await createRes.json();
      const res = await request.delete(`${API}/staff/${staff.id}`);
      expect(res.ok()).toBeTruthy();
    });

    test("GET /staff/:id/hierarchy returns chain", async ({ request }) => {
      const staffRes = await request.get(`${API}/staff`);
      const staffList = await staffRes.json();
      const withBlock = staffList.find((s) => s.blockId);
      if (withBlock) {
        const res = await request.get(`${API}/staff/${withBlock.id}/hierarchy`);
        expect(res.ok()).toBeTruthy();
        const chain = await res.json();
        expect(Array.isArray(chain)).toBeTruthy();
        expect(chain.length).toBeGreaterThan(0);
        expect(chain[0]).toHaveProperty("name");
        expect(chain[0]).toHaveProperty("type");
      }
    });

    test("GET /orgchart/hierarchy/:blockId returns hierarchy preview", async ({ request }) => {
      const chartRes = await request.get(`${API}/orgchart`);
      const chart = await chartRes.json();
      const posBlock = chart.nodes.find((n) => n.data.type === "position");
      if (posBlock) {
        const res = await request.get(`${API}/orgchart/hierarchy/${posBlock.id}`);
        expect(res.ok()).toBeTruthy();
        const chain = await res.json();
        expect(Array.isArray(chain)).toBeTruthy();
      }
    });

    test("POST /staff fails with duplicate email", async ({ request }) => {
      const ts = Date.now();
      const email = `dup${ts}@test.com`;
      await request.post(`${API}/staff`, { data: { name: "First", email } });
      const res = await request.post(`${API}/staff`, { data: { name: "Second", email } });
      expect(res.ok()).toBeFalsy();
      // cleanup
      const list = await (await request.get(`${API}/staff`)).json();
      const created = list.find((s) => s.email === email);
      if (created) await request.delete(`${API}/staff/${created.id}`);
    });

    test.afterAll(async ({ request }) => {
      // cleanup any test staff
      const list = await (await request.get(`${API}/staff`)).json();
      for (const s of list) {
        if (s.email?.includes("@test.com") || s.name?.startsWith("API Staff") || s.name?.startsWith("Test User")) {
          await request.delete(`${API}/staff/${s.id}`);
        }
      }
    });
  });
});
