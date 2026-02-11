import { FastifyInstance } from "fastify";
import orgchartRoutes from "./orgchart.js";
import staffRoutes from "./staff.js";

export default async function routes(app: FastifyInstance) {
  app.get("/api/health", async () => ({ status: "ok" }));
  await app.register(orgchartRoutes);
  await app.register(staffRoutes);
}
