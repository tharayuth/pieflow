import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Clearing all data...\n");

  const staff = await prisma.staff.deleteMany();
  console.log(`  Deleted ${staff.count} staff`);

  const forms = await prisma.form.deleteMany();
  console.log(`  Deleted ${forms.count} forms`);

  const orgChart = await prisma.orgChart.deleteMany();
  console.log(`  Deleted ${orgChart.count} org charts`);

  const jobTitles = await prisma.jobTitle.deleteMany();
  console.log(`  Deleted ${jobTitles.count} job titles`);

  const roles = await prisma.role.deleteMany();
  console.log(`  Deleted ${roles.count} roles`);

  console.log("\nAll data cleared!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
