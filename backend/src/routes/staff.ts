import { FastifyInstance } from "fastify";
import prisma from "../config/database.js";
import { CreateStaffBody, UpdateStaffBody, IdParams } from "../types/index.js";

interface OrgNode {
  id: string;
  data: { name: string; type: string; roles?: string[]; jobTitleId?: string | null };
}
interface OrgEdge {
  source: string;
  target: string;
}

interface HierarchyItem {
  id: string;
  name: string;
  type: string;
  staffNames?: string[];
}

function buildHierarchy(
  blockId: string,
  nodes: OrgNode[],
  edges: OrgEdge[],
  staffByBlock: Map<string, string[]>,
  jobTitleMap: Map<string, string>
): HierarchyItem[] {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const chain: HierarchyItem[] = [];
  let current = blockId;
  const visited = new Set<string>();

  while (current && !visited.has(current)) {
    visited.add(current);
    const node = nodeMap.get(current);
    if (!node) break;
    let displayName = node.data.name;
    if (node.data.type === "position" && node.data.jobTitleId) {
      displayName = jobTitleMap.get(node.data.jobTitleId) || node.data.name;
    }
    const item: HierarchyItem = {
      id: node.id,
      name: displayName,
      type: node.data.type,
    };
    const names = staffByBlock.get(node.id);
    if (names?.length) item.staffNames = names;
    chain.unshift(item);
    const parentEdge = edges.find((e) => e.target === current);
    current = parentEdge ? parentEdge.source : "";
  }

  return chain;
}

async function getJobTitleMap() {
  const jts = await prisma.jobTitle.findMany();
  return new Map(jts.map((jt) => [jt.id, jt.name]));
}

async function getStaffByBlock() {
  const allStaff = await prisma.staff.findMany({ select: { name: true, blockId: true } });
  const map = new Map<string, string[]>();
  for (const s of allStaff) {
    if (!s.blockId) continue;
    if (!map.has(s.blockId)) map.set(s.blockId, []);
    map.get(s.blockId)!.push(s.name);
  }
  return map;
}

export default async function staffRoutes(app: FastifyInstance) {
  app.get("/api/staff", async () => {
    return prisma.staff.findMany({ orderBy: { name: "asc" } });
  });

  app.post<{ Body: CreateStaffBody }>("/api/staff", async (req, reply) => {
    const staff = await prisma.staff.create({ data: req.body as any });
    reply.code(201);
    return staff;
  });

  app.patch<{ Params: IdParams; Body: UpdateStaffBody }>(
    "/api/staff/:id",
    async (req) => {
      return prisma.staff.update({
        where: { id: req.params.id },
        data: req.body as any,
      });
    }
  );

  app.delete<{ Params: IdParams }>("/api/staff/:id", async (req, reply) => {
    await prisma.staff.delete({ where: { id: req.params.id } });
    reply.code(204);
  });

  app.get<{ Params: IdParams }>("/api/staff/:id/hierarchy", async (req) => {
    const staff = await prisma.staff.findUnique({
      where: { id: req.params.id },
    });
    if (!staff?.blockId) return [];

    const chart = await prisma.orgChart.findFirst({
      orderBy: { updatedAt: "desc" },
    });
    if (!chart) return [];

    const nodes = chart.nodes as unknown as OrgNode[];
    const edges = chart.edges as unknown as OrgEdge[];
    const staffByBlock = await getStaffByBlock();
    const jobTitleMap = await getJobTitleMap();
    return buildHierarchy(staff.blockId, nodes, edges, staffByBlock, jobTitleMap);
  });

  app.get("/api/orgchart/hierarchy/:blockId", async (req) => {
    const { blockId } = req.params as { blockId: string };
    const chart = await prisma.orgChart.findFirst({
      orderBy: { updatedAt: "desc" },
    });
    if (!chart) return [];

    const nodes = chart.nodes as unknown as OrgNode[];
    const edges = chart.edges as unknown as OrgEdge[];
    const staffByBlock = await getStaffByBlock();
    const jobTitleMap = await getJobTitleMap();
    return buildHierarchy(blockId, nodes, edges, staffByBlock, jobTitleMap);
  });
}
