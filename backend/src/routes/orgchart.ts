import { FastifyInstance } from "fastify";
import prisma from "../config/database.js";
import { SaveOrgChartBody, CreateRoleBody, CreateJobTitleBody, IdParams } from "../types/index.js";

export default async function orgchartRoutes(app: FastifyInstance) {
  app.get("/api/orgchart", async () => {
    let chart = await prisma.orgChart.findFirst({
      orderBy: { updatedAt: "desc" },
    });
    if (!chart) {
      chart = await prisma.orgChart.create({ data: {} });
    }
    return chart;
  });

  app.put<{ Body: SaveOrgChartBody }>("/api/orgchart", async (req) => {
    const { nodes, edges } = req.body;
    let chart = await prisma.orgChart.findFirst({
      orderBy: { updatedAt: "desc" },
    });
    if (chart) {
      return prisma.orgChart.update({
        where: { id: chart.id },
        data: { nodes, edges },
      });
    }
    return prisma.orgChart.create({ data: { nodes, edges } });
  });

  app.get("/api/roles", async () => {
    return prisma.role.findMany({ orderBy: { name: "asc" } });
  });

  app.post<{ Body: CreateRoleBody }>("/api/roles", async (req, reply) => {
    const { name } = req.body;
    const existing = await prisma.role.findUnique({ where: { name } });
    if (existing) return existing;
    const role = await prisma.role.create({ data: { name } });
    reply.code(201);
    return role;
  });

  app.delete<{ Params: IdParams }>("/api/roles/:id", async (req, reply) => {
    await prisma.role.delete({ where: { id: req.params.id } });
    reply.code(204);
  });

  app.get("/api/job-titles", async () => {
    return prisma.jobTitle.findMany({ orderBy: { name: "asc" } });
  });

  app.post<{ Body: CreateJobTitleBody }>("/api/job-titles", async (req, reply) => {
    const { name } = req.body;
    const existing = await prisma.jobTitle.findUnique({ where: { name } });
    if (existing) return existing;
    const jt = await prisma.jobTitle.create({ data: { name } });
    reply.code(201);
    return jt;
  });

  app.patch<{ Params: IdParams; Body: CreateJobTitleBody }>("/api/job-titles/:id", async (req) => {
    return prisma.jobTitle.update({
      where: { id: req.params.id },
      data: { name: req.body.name },
    });
  });

  app.delete<{ Params: IdParams }>("/api/job-titles/:id", async (req, reply) => {
    await prisma.jobTitle.delete({ where: { id: req.params.id } });
    reply.code(204);
  });
}
