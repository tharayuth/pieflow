import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.orgChart.deleteMany();
  await prisma.role.deleteMany();

  const roles = ["CEO", "CFO", "CTO", "CMO", "Senior Dev", "Junior Dev", "Marketing Manager"];
  for (const name of roles) {
    await prisma.role.create({ data: { name } });
  }

  await prisma.orgChart.create({
    data: {
      name: "default",
      nodes: [
        {
          id: "block-1",
          type: "blockNode",
          position: { x: 300, y: 50 },
          data: { name: "PieFlow Corp", type: "company", roles: [] },
        },
        {
          id: "block-2",
          type: "blockNode",
          position: { x: 100, y: 250 },
          data: { name: "Engineering", type: "department", roles: [] },
        },
        {
          id: "block-3",
          type: "blockNode",
          position: { x: 500, y: 250 },
          data: { name: "Marketing", type: "department", roles: [] },
        },
        {
          id: "block-4",
          type: "blockNode",
          position: { x: 300, y: 200 },
          data: { name: "C-Suite", type: "position", roles: ["CEO", "CFO"] },
        },
        {
          id: "block-5",
          type: "blockNode",
          position: { x: 100, y: 400 },
          data: { name: "Dev Team", type: "position", roles: ["CTO", "Senior Dev", "Junior Dev"] },
        },
        {
          id: "block-6",
          type: "blockNode",
          position: { x: 500, y: 400 },
          data: { name: "Marketing Team", type: "position", roles: ["CMO", "Marketing Manager"] },
        },
      ],
      edges: [
        { id: "e-1-4", source: "block-1", target: "block-4", type: "smoothstep" },
        { id: "e-4-2", source: "block-4", target: "block-2", type: "smoothstep" },
        { id: "e-4-3", source: "block-4", target: "block-3", type: "smoothstep" },
        { id: "e-2-5", source: "block-2", target: "block-5", type: "smoothstep" },
        { id: "e-3-6", source: "block-3", target: "block-6", type: "smoothstep" },
      ],
    },
  });

  console.log("Seed completed");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
