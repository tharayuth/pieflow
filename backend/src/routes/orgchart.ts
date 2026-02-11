import { FastifyInstance } from "fastify";
import prisma from "../config/database.js";
import { SaveOrgChartBody, CreateRoleBody, IdParams } from "../types/index.js";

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
}
