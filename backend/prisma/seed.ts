import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clear all existing data
  await prisma.staff.deleteMany();
  await prisma.form.deleteMany();
  await prisma.orgChart.deleteMany();
  await prisma.jobTitle.deleteMany();
  await prisma.role.deleteMany();

  console.log("Cleared existing data");

  // --- Roles ---
  const roleNames = [
    "CEO", "CFO",
    "CTO", "CMO", "COO",
    "VP of Engineering", "IT Manager",
    "Marketing Manager", "Sales Manager",
    "HR Manager", "Finance Manager",
    "Senior Developer", "Junior Developer", "QA Engineer",
    "System Admin", "Network Engineer",
    "Marketing Specialist", "Content Creator",
    "Sales Executive",
    "HR Officer", "Recruiter",
    "Accountant",
    "Product Manager",
  ];
  for (const name of roleNames) {
    await prisma.role.create({ data: { name } });
  }
  console.log(`Created ${roleNames.length} roles`);

  // --- Job Titles ---
  const jobTitleNames = [
    "Chief Executive Officer", "Chief Financial Officer",
    "Chief Technology Officer", "Chief Marketing Officer", "Chief Operating Officer",
    "Vice President of Engineering", "IT Manager",
    "Marketing Manager", "Sales Manager",
    "HR Manager", "Finance Manager",
    "Senior Software Engineer", "Software Engineer", "QA Engineer",
    "System Administrator", "Network Engineer",
    "Marketing Specialist", "Content Creator",
    "Sales Executive",
    "HR Officer", "Recruiter",
    "Accountant",
    "Product Manager",
  ];
  for (const name of jobTitleNames) {
    await prisma.jobTitle.create({ data: { name } });
  }
  console.log(`Created ${jobTitleNames.length} job titles`);

  // --- Org Chart ---
  // Hierarchy:
  //   Company
  //     └─ C-Suite
  //         ├─ ส่วนเทคโนโลยี ─ หัวหน้าส่วน(CTO)
  //         │    ├─ แผนกพัฒนาซอฟต์แวร์ ─ หัวหน้าแผนก(VP Eng)
  //         │    │    ├─ Dev Team (Sr Dev, Jr Dev x2)
  //         │    │    └─ QA Team (QA Eng)
  //         │    └─ แผนก IT ─ หัวหน้าแผนก(IT Mgr)
  //         │         └─ IT Team (SysAdmin, NetEng)
  //         ├─ ส่วนธุรกิจ ─ หัวหน้าส่วน(CMO)
  //         │    ├─ แผนกการตลาด ─ หัวหน้าแผนก(Mkt Mgr)
  //         │    │    └─ Marketing Team
  //         │    └─ แผนกขาย ─ หัวหน้าแผนก(Sales Mgr)
  //         │         └─ Sales Team
  //         └─ ส่วนบริหาร ─ หัวหน้าส่วน(COO)
  //              ├─ แผนก HR ─ หัวหน้าแผนก(HR Mgr)
  //              │    └─ HR Team
  //              └─ แผนกการเงิน ─ หัวหน้าแผนก(Finance Mgr)
  //                   └─ Finance Team

  const Y = { company: 0, csuite: 150, division: 300, divHead: 450, dept: 600, deptHead: 750, team: 900 };

  const orgChart = await prisma.orgChart.create({
    data: {
      name: "default",
      nodes: [
        // === Level 0: Company ===
        { id: "b-company", type: "blockNode", position: { x: 500, y: Y.company },
          data: { name: "PieFlow Corp", type: "company", roles: [] } },

        // === Level 1: C-Suite ===
        { id: "b-csuite", type: "blockNode", position: { x: 500, y: Y.csuite },
          data: { name: "C-Suite", type: "position", roles: ["CEO", "CFO"] } },

        // === Level 2: ส่วน (Divisions) ===
        { id: "b-div-tech", type: "blockNode", position: { x: 100, y: Y.division },
          data: { name: "ส่วนเทคโนโลยี", type: "department", roles: [] } },
        { id: "b-div-biz", type: "blockNode", position: { x: 500, y: Y.division },
          data: { name: "ส่วนธุรกิจ", type: "department", roles: [] } },
        { id: "b-div-admin", type: "blockNode", position: { x: 900, y: Y.division },
          data: { name: "ส่วนบริหาร", type: "department", roles: [] } },

        // === Level 3: หัวหน้าส่วน ===
        { id: "b-head-tech", type: "blockNode", position: { x: 100, y: Y.divHead },
          data: { name: "หัวหน้าส่วนเทคโนโลยี", type: "position", roles: ["CTO"] } },
        { id: "b-head-biz", type: "blockNode", position: { x: 500, y: Y.divHead },
          data: { name: "หัวหน้าส่วนธุรกิจ", type: "position", roles: ["CMO"] } },
        { id: "b-head-admin", type: "blockNode", position: { x: 900, y: Y.divHead },
          data: { name: "หัวหน้าส่วนบริหาร", type: "position", roles: ["COO"] } },

        // === Level 4: แผนก (Departments) ===
        // -- ภายใต้ ส่วนเทคโนโลยี --
        { id: "b-dept-dev", type: "blockNode", position: { x: -50, y: Y.dept },
          data: { name: "แผนกพัฒนาซอฟต์แวร์", type: "department", roles: [] } },
        { id: "b-dept-it", type: "blockNode", position: { x: 250, y: Y.dept },
          data: { name: "แผนก IT Infrastructure", type: "department", roles: [] } },
        // -- ภายใต้ ส่วนธุรกิจ --
        { id: "b-dept-mkt", type: "blockNode", position: { x: 400, y: Y.dept },
          data: { name: "แผนกการตลาด", type: "department", roles: [] } },
        { id: "b-dept-sales", type: "blockNode", position: { x: 600, y: Y.dept },
          data: { name: "แผนกขาย", type: "department", roles: [] } },
        // -- ภายใต้ ส่วนบริหาร --
        { id: "b-dept-hr", type: "blockNode", position: { x: 800, y: Y.dept },
          data: { name: "แผนก HR", type: "department", roles: [] } },
        { id: "b-dept-fin", type: "blockNode", position: { x: 1000, y: Y.dept },
          data: { name: "แผนกการเงิน", type: "department", roles: [] } },

        // === Level 5: หัวหน้าแผนก ===
        { id: "b-mgr-dev", type: "blockNode", position: { x: -50, y: Y.deptHead },
          data: { name: "หัวหน้าแผนกพัฒนาฯ", type: "position", roles: ["VP of Engineering"] } },
        { id: "b-mgr-it", type: "blockNode", position: { x: 250, y: Y.deptHead },
          data: { name: "หัวหน้าแผนก IT", type: "position", roles: ["IT Manager"] } },
        { id: "b-mgr-mkt", type: "blockNode", position: { x: 400, y: Y.deptHead },
          data: { name: "หัวหน้าแผนกการตลาด", type: "position", roles: ["Marketing Manager"] } },
        { id: "b-mgr-sales", type: "blockNode", position: { x: 600, y: Y.deptHead },
          data: { name: "หัวหน้าแผนกขาย", type: "position", roles: ["Sales Manager"] } },
        { id: "b-mgr-hr", type: "blockNode", position: { x: 800, y: Y.deptHead },
          data: { name: "หัวหน้าแผนก HR", type: "position", roles: ["HR Manager"] } },
        { id: "b-mgr-fin", type: "blockNode", position: { x: 1000, y: Y.deptHead },
          data: { name: "หัวหน้าแผนกการเงิน", type: "position", roles: ["Finance Manager"] } },

        // === Level 6: Teams ===
        { id: "b-team-dev", type: "blockNode", position: { x: -150, y: Y.team },
          data: { name: "Dev Team", type: "position", roles: ["Senior Developer", "Junior Developer"] } },
        { id: "b-team-qa", type: "blockNode", position: { x: 50, y: Y.team },
          data: { name: "QA Team", type: "position", roles: ["QA Engineer", "Product Manager"] } },
        { id: "b-team-it", type: "blockNode", position: { x: 250, y: Y.team },
          data: { name: "IT Team", type: "position", roles: ["System Admin", "Network Engineer"] } },
        { id: "b-team-mkt", type: "blockNode", position: { x: 400, y: Y.team },
          data: { name: "Marketing Team", type: "position", roles: ["Marketing Specialist", "Content Creator"] } },
        { id: "b-team-sales", type: "blockNode", position: { x: 600, y: Y.team },
          data: { name: "Sales Team", type: "position", roles: ["Sales Executive"] } },
        { id: "b-team-hr", type: "blockNode", position: { x: 800, y: Y.team },
          data: { name: "HR Team", type: "position", roles: ["HR Officer", "Recruiter"] } },
        { id: "b-team-fin", type: "blockNode", position: { x: 1000, y: Y.team },
          data: { name: "Finance Team", type: "position", roles: ["Accountant"] } },
      ],
      edges: [
        // Company → C-Suite
        { id: "e-comp-cs", source: "b-company", target: "b-csuite", type: "smoothstep" },
        // C-Suite → ส่วน
        { id: "e-cs-tech", source: "b-csuite", target: "b-div-tech", type: "smoothstep" },
        { id: "e-cs-biz", source: "b-csuite", target: "b-div-biz", type: "smoothstep" },
        { id: "e-cs-admin", source: "b-csuite", target: "b-div-admin", type: "smoothstep" },
        // ส่วน → หัวหน้าส่วน
        { id: "e-tech-head", source: "b-div-tech", target: "b-head-tech", type: "smoothstep" },
        { id: "e-biz-head", source: "b-div-biz", target: "b-head-biz", type: "smoothstep" },
        { id: "e-admin-head", source: "b-div-admin", target: "b-head-admin", type: "smoothstep" },
        // หัวหน้าส่วน → แผนก
        { id: "e-htech-dev", source: "b-head-tech", target: "b-dept-dev", type: "smoothstep" },
        { id: "e-htech-it", source: "b-head-tech", target: "b-dept-it", type: "smoothstep" },
        { id: "e-hbiz-mkt", source: "b-head-biz", target: "b-dept-mkt", type: "smoothstep" },
        { id: "e-hbiz-sales", source: "b-head-biz", target: "b-dept-sales", type: "smoothstep" },
        { id: "e-hadmin-hr", source: "b-head-admin", target: "b-dept-hr", type: "smoothstep" },
        { id: "e-hadmin-fin", source: "b-head-admin", target: "b-dept-fin", type: "smoothstep" },
        // แผนก → หัวหน้าแผนก
        { id: "e-ddev-mgr", source: "b-dept-dev", target: "b-mgr-dev", type: "smoothstep" },
        { id: "e-dit-mgr", source: "b-dept-it", target: "b-mgr-it", type: "smoothstep" },
        { id: "e-dmkt-mgr", source: "b-dept-mkt", target: "b-mgr-mkt", type: "smoothstep" },
        { id: "e-dsales-mgr", source: "b-dept-sales", target: "b-mgr-sales", type: "smoothstep" },
        { id: "e-dhr-mgr", source: "b-dept-hr", target: "b-mgr-hr", type: "smoothstep" },
        { id: "e-dfin-mgr", source: "b-dept-fin", target: "b-mgr-fin", type: "smoothstep" },
        // หัวหน้าแผนก → Teams
        { id: "e-mdev-tdev", source: "b-mgr-dev", target: "b-team-dev", type: "smoothstep" },
        { id: "e-mdev-tqa", source: "b-mgr-dev", target: "b-team-qa", type: "smoothstep" },
        { id: "e-mit-tit", source: "b-mgr-it", target: "b-team-it", type: "smoothstep" },
        { id: "e-mmkt-tmkt", source: "b-mgr-mkt", target: "b-team-mkt", type: "smoothstep" },
        { id: "e-msales-tsales", source: "b-mgr-sales", target: "b-team-sales", type: "smoothstep" },
        { id: "e-mhr-thr", source: "b-mgr-hr", target: "b-team-hr", type: "smoothstep" },
        { id: "e-mfin-tfin", source: "b-mgr-fin", target: "b-team-fin", type: "smoothstep" },
      ],
    },
  });
  console.log(`Created org chart: ${orgChart.id}`);

  // --- Staff ---
  const staffData = [
    // C-Suite
    { name: "สมชาย วิสัยทัศน์", email: "somchai.ceo@pieflow.co", phone: "081-111-1001", blockId: "b-csuite", roles: ["CEO"] },
    { name: "สมหญิง การเงิน", email: "somying.cfo@pieflow.co", phone: "081-111-1002", blockId: "b-csuite", roles: ["CFO"] },

    // หัวหน้าส่วน
    { name: "วิศวะ เทคโนโลยี", email: "wisawa.cto@pieflow.co", phone: "081-222-2001", blockId: "b-head-tech", roles: ["CTO"] },
    { name: "การตลาด รุ่งเรือง", email: "karntalad.cmo@pieflow.co", phone: "081-222-2002", blockId: "b-head-biz", roles: ["CMO"] },
    { name: "บริหาร จัดการ", email: "boriharn.coo@pieflow.co", phone: "081-222-2003", blockId: "b-head-admin", roles: ["COO"] },

    // หัวหน้าแผนก
    { name: "ประวิทย์ โค้ดดี", email: "prawit.vp@pieflow.co", phone: "081-333-3001", blockId: "b-mgr-dev", roles: ["VP of Engineering"] },
    { name: "ไอที อินฟรา", email: "it.mgr@pieflow.co", phone: "081-333-3002", blockId: "b-mgr-it", roles: ["IT Manager"] },
    { name: "มาร์เก็ต ติ้ง", email: "mkt.mgr@pieflow.co", phone: "081-333-3003", blockId: "b-mgr-mkt", roles: ["Marketing Manager"] },
    { name: "เซลส์ แมน", email: "sales.mgr@pieflow.co", phone: "081-333-3004", blockId: "b-mgr-sales", roles: ["Sales Manager"] },
    { name: "บุคคล ดูแล", email: "hr.mgr@pieflow.co", phone: "081-333-3005", blockId: "b-mgr-hr", roles: ["HR Manager"] },
    { name: "บัญชี ตรวจสอบ", email: "fin.mgr@pieflow.co", phone: "081-333-3006", blockId: "b-mgr-fin", roles: ["Finance Manager"] },

    // Dev Team
    { name: "นภา ดีบัก", email: "napa.sr@pieflow.co", phone: "081-444-4001", blockId: "b-team-dev", roles: ["Senior Developer"] },
    { name: "ธนา ฟูลสแตก", email: "thana.sr@pieflow.co", phone: "081-444-4002", blockId: "b-team-dev", roles: ["Senior Developer"] },
    { name: "ศิริ รีแอค", email: "siri.jr@pieflow.co", phone: "081-444-4003", blockId: "b-team-dev", roles: ["Junior Developer"] },
    { name: "ปิยะ โนด", email: "piya.jr@pieflow.co", phone: "081-444-4004", blockId: "b-team-dev", roles: ["Junior Developer"] },
    { name: "กมล ไพธอน", email: "kamon.jr@pieflow.co", phone: "081-444-4005", blockId: "b-team-dev", roles: ["Junior Developer"] },

    // QA Team
    { name: "ทดสอบ คิวเอ", email: "totsob.qa@pieflow.co", phone: "081-444-5001", blockId: "b-team-qa", roles: ["QA Engineer"] },
    { name: "ผลิตภัณฑ์ แมน", email: "product.pm@pieflow.co", phone: "081-444-5002", blockId: "b-team-qa", roles: ["Product Manager"] },

    // IT Team
    { name: "ระบบ แอดมิน", email: "sys.admin@pieflow.co", phone: "081-444-6001", blockId: "b-team-it", roles: ["System Admin"] },
    { name: "เน็ตเวิร์ค เอ็นจิเนียร์", email: "net.eng@pieflow.co", phone: "081-444-6002", blockId: "b-team-it", roles: ["Network Engineer"] },

    // Marketing Team
    { name: "โปรโมท ดิจิทัล", email: "promot.mkt@pieflow.co", phone: "081-555-5001", blockId: "b-team-mkt", roles: ["Marketing Specialist"] },
    { name: "คอนเทนต์ ครีเอท", email: "content.mkt@pieflow.co", phone: "081-555-5002", blockId: "b-team-mkt", roles: ["Content Creator"] },

    // Sales Team
    { name: "ขาย เก่ง", email: "kai.sales@pieflow.co", phone: "081-555-6001", blockId: "b-team-sales", roles: ["Sales Executive"] },
    { name: "ปิดดีล สำเร็จ", email: "deal.sales@pieflow.co", phone: "081-555-6002", blockId: "b-team-sales", roles: ["Sales Executive"] },

    // HR Team
    { name: "สรรหา คนดี", email: "recruit.hr@pieflow.co", phone: "081-666-6001", blockId: "b-team-hr", roles: ["Recruiter"] },
    { name: "ดูแล พนักงาน", email: "officer.hr@pieflow.co", phone: "081-666-6002", blockId: "b-team-hr", roles: ["HR Officer"] },

    // Finance Team
    { name: "สมุดบัญชี ครบ", email: "acc1.fin@pieflow.co", phone: "081-777-7001", blockId: "b-team-fin", roles: ["Accountant"] },
    { name: "งบดุล ตรง", email: "acc2.fin@pieflow.co", phone: "081-777-7002", blockId: "b-team-fin", roles: ["Accountant"] },
  ];

  for (const s of staffData) {
    await prisma.staff.create({ data: s });
  }
  console.log(`Created ${staffData.length} staff members`);

  // --- Forms (sample) ---
  const formsData = [
    {
      name: "ใบลา",
      description: "แบบฟอร์มขอลาหยุด/ลาป่วย/ลากิจ",
      schema: {
        fields: [
          { name: "leave_type", label: "ประเภทการลา", type: "select", options: ["ลาป่วย", "ลากิจ", "ลาพักร้อน"] },
          { name: "start_date", label: "วันที่เริ่ม", type: "date" },
          { name: "end_date", label: "วันที่สิ้นสุด", type: "date" },
          { name: "reason", label: "เหตุผล", type: "textarea" },
        ],
      },
    },
    {
      name: "ใบเบิกค่าใช้จ่าย",
      description: "แบบฟอร์มเบิกค่าใช้จ่ายทั่วไป",
      schema: {
        fields: [
          { name: "amount", label: "จำนวนเงิน (บาท)", type: "number" },
          { name: "category", label: "หมวดหมู่", type: "select", options: ["ค่าเดินทาง", "ค่าอาหาร", "ค่าอุปกรณ์", "อื่นๆ"] },
          { name: "description", label: "รายละเอียด", type: "textarea" },
          { name: "receipt", label: "แนบใบเสร็จ", type: "file" },
        ],
      },
    },
  ];

  for (const f of formsData) {
    await prisma.form.create({ data: f });
  }
  console.log(`Created ${formsData.length} forms`);

  console.log("\nSeed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
