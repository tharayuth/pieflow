import { FastifyInstance } from "fastify";
import prisma from "../config/database.js";
import { CreateFormBody, UpdateFormBody, IdParams } from "../types/index.js";

export default async function formRoutes(app: FastifyInstance) {
  app.get("/api/forms", async () => {
    return prisma.form.findMany({ orderBy: { updatedAt: "desc" } });
  });

  app.get<{ Params: IdParams }>("/api/forms/:id", async (req, reply) => {
    const form = await prisma.form.findUnique({ where: { id: req.params.id } });
    if (!form) { reply.code(404); return { error: "Not found" }; }
    return form;
  });

  app.post<{ Body: CreateFormBody }>("/api/forms", async (req, reply) => {
    const { name, description, schema } = req.body;
    const form = await prisma.form.create({
      data: { name, description, schema: schema ?? {} },
    });
    reply.code(201);
    return form;
  });

  app.patch<{ Params: IdParams; Body: UpdateFormBody }>("/api/forms/:id", async (req) => {
    const data: Record<string, unknown> = {};
    if (req.body.name !== undefined) data.name = req.body.name;
    if (req.body.description !== undefined) data.description = req.body.description;
    if (req.body.schema !== undefined) data.schema = req.body.schema;
    return prisma.form.update({ where: { id: req.params.id }, data });
  });

  app.delete<{ Params: IdParams }>("/api/forms/:id", async (req, reply) => {
    await prisma.form.delete({ where: { id: req.params.id } });
    reply.code(204);
  });
}
