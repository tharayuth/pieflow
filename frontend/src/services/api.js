const BASE = "/api";

export const orgApi = {
  async getOrgChart() {
    const res = await fetch(`${BASE}/orgchart`);
    return res.json();
  },
  async saveOrgChart(nodes, edges) {
    const res = await fetch(`${BASE}/orgchart`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nodes, edges }),
    });
    return res.json();
  },
  async getRoles() {
    const res = await fetch(`${BASE}/roles`);
    return res.json();
  },
  async createRole(name) {
    const res = await fetch(`${BASE}/roles`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    return res.json();
  },
  async deleteRole(id) {
    await fetch(`${BASE}/roles/${id}`, { method: "DELETE" });
  },
};
