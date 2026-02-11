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
  async getJobTitles() {
    const res = await fetch(`${BASE}/job-titles`);
    return res.json();
  },
  async createJobTitle(name) {
    const res = await fetch(`${BASE}/job-titles`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    return res.json();
  },
  async updateJobTitle(id, name) {
    const res = await fetch(`${BASE}/job-titles/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    return res.json();
  },
  async deleteJobTitle(id) {
    await fetch(`${BASE}/job-titles/${id}`, { method: "DELETE" });
  },
};

export const formsApi = {
  async getForms() {
    const res = await fetch(`${BASE}/forms`);
    return res.json();
  },
  async getForm(id) {
    const res = await fetch(`${BASE}/forms/${id}`);
    return res.json();
  },
  async createForm(data) {
    const res = await fetch(`${BASE}/forms`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async updateForm(id, data) {
    const res = await fetch(`${BASE}/forms/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async deleteForm(id) {
    await fetch(`${BASE}/forms/${id}`, { method: "DELETE" });
  },
};

export const staffApi = {
  async getStaff() {
    const res = await fetch(`${BASE}/staff`);
    return res.json();
  },
  async createStaff(data) {
    const res = await fetch(`${BASE}/staff`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async updateStaff(id, data) {
    const res = await fetch(`${BASE}/staff/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async deleteStaff(id) {
    await fetch(`${BASE}/staff/${id}`, { method: "DELETE" });
  },
  async getStaffHierarchy(id) {
    const res = await fetch(`${BASE}/staff/${id}/hierarchy`);
    return res.json();
  },
  async getBlockHierarchy(blockId) {
    const res = await fetch(`${BASE}/orgchart/hierarchy/${blockId}`);
    return res.json();
  },
};
