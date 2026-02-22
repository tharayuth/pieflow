# REQUIREMENTS.md

Requirements ของระบบ PieFlow Workflow Management System แบ่งเป็น **8 โมดูลหลัก**

---

## REQ-001: Organization & Identity Management

_รากฐานสำคัญที่กำหนดว่า "ใคร" ทำอะไรได้บ้าง และงานจะวิ่งไปหา "ใคร"_

### REQ-001.1: Dynamic Organizational Chart
- โครงสร้างแบบ Hierarchy: Company → C-Suite → ส่วน (Division) → หัวหน้าส่วน → แผนก (Department) → หัวหน้าแผนก → Team
- รองรับ Multi-Branch และ Multi-Company
- กำหนด Acting Position (รักษาการแทน) ได้
- Block types: company, branch, department, position
- Position ผูก Role ได้หลาย roles, ผูก Job Title (master data)
- แสดง Staff บน Position blocks

### REQ-001.2: Role & Group Management
- **Static Roles:** กลุ่มระบุตัวชัดเจน (เช่น "IT Committee", "HR Admin")
- **Dynamic Roles (Relative Roles):** ระบบหาคนอัตโนมัติตามบริบท — _สำคัญมาก_ ไม่ต้อง Fix ชื่อคนใน Flow
  - Manager of Requester
  - HOD of Requester (Head of Department)
  - CEO of Requester's Company
- Role เก็บเป็น Tag reusable ข้าม Block

### REQ-001.3: Delegation & Out of Office
- ตั้งช่วงเวลาลางาน/ไม่อยู่
- กำหนดผู้รับมอบหมาย (Delegatee) ทั้งหมดหรือเฉพาะบาง Process
- Log "อนุมัติโดย B (ในนาม A)"

### REQ-001.4: Staff Management
- CRUD พนักงาน (name, email, phone, blockId, roles)
- เลือก Position จาก Org Chart
- เลือกหลาย Role ต่อคน
- แสดง Organization Chain (hierarchy breadcrumb)

---

## REQ-002: Form Designer

_ส่วนที่ User ใช้กรอกข้อมูล ต้องยืดหยุ่นและฉลาด_

### REQ-002.1: Drag & Drop Form Builder
- ลาก Field types: Text, Number, Date, Dropdown, File Upload, Checkbox, Radio
- จัด Layout (columns, sections)
- กำหนด Validation Rules (required, min/max, regex)
- ใช้ @bpmn-io/form-js เป็น editor

### REQ-002.2: Visibility & Logic Rules
- ซ่อน/แสดง Field ตามเงื่อนไข (เช่น ถ้าเลือก "เบิกค่าเดินทาง" แสดงช่อง "ระยะทาง")
- Disable/Read-only Field ตาม State ของ Flow (เช่น ตอนขอแก้ไขได้ พอถึง "อนุมัติ" ห้ามแก้ตัวเลข)

### REQ-002.3: Advanced Calculations (Formulas)
- สูตรแบบ Excel: `Total = Qty * Price * (1 + Vat/100)`
- Auto-calculate on field change

### REQ-002.4: External Data Source (Lookup)
- Dropdown ดึงข้อมูลจาก Database/API
- Auto-fill fields (พิมพ์รหัสพนักงาน → ชื่อ-นามสกุลขึ้นอัตโนมัติ)

---

## REQ-003: Workflow Designer

_สมองของระบบ — ออกแบบกระบวนการอนุมัติ_

### REQ-003.1: Visual Process Modeler
- Node types: Start, Task, Decision, End, Parallel Gateway
- ลาก-วางเชื่อม nodes ด้วย ReactFlow
- Custom nodes: StateNode, ActionNode, RoleNode

### REQ-003.2: State & Transition Logic
- Routing Logic: เงื่อนไข (ถ้ายอดเงิน > 50,000 วิ่งเส้นบน, น้อยกว่า วิ่งเส้นล่าง)
- Loop Back: ตีกลับไปแก้ไข (Rework) แล้วกลับมาจุดเดิมหรือจุดเริ่มใหม่ได้

### REQ-003.3: Permission Matrix per Node
- แต่ละ Node กำหนด: View / Edit / Approve / Reject / Comment Only
- ผูกกับ Role (static หรือ dynamic)

### REQ-003.4: Version Control (Process Versioning)
- แยก Draft (กำลังแก้) กับ Published (ใช้งานจริง)
- Running instances ใช้ flow version ที่เริ่มต้น — ใบเก่าต้องไม่พัง
- Migration option สำหรับย้ายไป version ใหม่

### REQ-003.5: SLA & Timeout Settings
- กำหนดเวลาต่อ Node (เช่น 2 วัน)
- Action on timeout: Notify / Auto-approve / Escalate (ส่งหาหัวหน้าของหัวหน้า)

---

## REQ-004: Process Execution

_หน้าจอที่ User ใช้งานทุกวัน_

### REQ-004.1: Smart Inbox / My Tasks
- แยก "To Do" (งานที่ต้องทำ) กับ "My Requests" (งานที่ขอไป)
- Filter: ด่วน, ใกล้หมดอายุ, ประเภทงาน
- Sort: วันที่, SLA remaining

### REQ-004.2: Action Buttons
- Dynamic buttons ตาม Workflow Node config (Approve, Reject, Send Back)
- ปุ่มเปลี่ยนไปตาม Logic ที่ออกแบบใน Workflow Designer
- Conditional visibility (role-based)

### REQ-004.3: Bulk Approval
- สำหรับผู้บริหาร: เลือกติ๊กหลายรายการ Approve/Reject พร้อมกัน

---

## REQ-005: Collaboration & Communication

_ลดการคุย LINE หรือ email แยกส่วน — ทุกอย่างอยู่ในเนื้องาน_

### REQ-005.1: Contextual Chat Stream
- Chat ผูกกับ Workflow Instance (Request ID)
- History Thread: ข้อความ + System Logs แทรกตามเวลา (เช่น A ถาม → B ตอบ → _System: B กดอนุมัติ_ → C ขอบคุณ)
- Real-time updates (WebSocket)

### REQ-005.2: Mentions & Notifications
- @username หรือ @RoleName mention
- ส่ง notification เฉพาะคนที่ถูก mention

### REQ-005.3: File Attachment in Chat
- แนบรูป/เอกสารในแชท (แยกจากไฟล์แนบหลักของฟอร์ม)

### REQ-005.4: Private Note vs Public Comment
- Public: ทุกคนที่เกี่ยวข้องเห็น
- Internal Note: เฉพาะผู้อนุมัติเห็น — ใช้ปรึกษากันก่อนตัดสินใจ

---

## REQ-006: Dashboard & Reporting

### REQ-006.1: Operational Dashboard
- Real-time workload per department/person
- Pending tasks count
- Charts: daily submissions, approval rates

### REQ-006.2: Performance Analytics (SLA Report)
- Bottleneck Analysis: งานกองค้างที่ใคร/ขั้นตอนไหนนานสุด
- Average Resolution Time

### REQ-006.3: Custom Report Generator
- เลือก columns, Export Excel/CSV

---

## REQ-007: Audit & Security

### REQ-007.1: Granular Audit Trail
- **Who:** User ID, Name, IP Address, Device
- **What:** Action (Create, Edit, Approve, View)
- **Change Log:** ค่าเดิม → ค่าใหม่ (เช่น เปลี่ยนยอดจาก 500 เป็น 5,000)
- **When:** Timestamp

### REQ-007.2: Digital Signature / E-Signature
- เก็บภาพลายเซ็น หรือ Certificate ยืนยันตัวตนตอนกดอนุมัติ

---

## REQ-008: Integration & Automation

### REQ-008.1: PDF Generation
- Template-based PDF (Word/PDF template)
- Auto-fill form data + signatures
- สร้างหนังสือราชการ, PO ที่มีลายเซ็นครบถ้วน

### REQ-008.2: Webhooks & API
- **Outbound:** ยิง webhook เมื่อ status change (แจ้งระบบบัญชี, LINE, Slack)
- **Inbound:** รับ API สร้าง instance (เช่น IoT ตรวจจับความร้อน → เปิดใบแจ้งซ่อมอัตโนมัติ)

---

## Non-Functional Requirements

### NFR-001: Tech Stack
- **Frontend:** React 18 + Vite + Redux Toolkit + ReactFlow + Ant Design
- **Backend:** Fastify + Prisma + PostgreSQL
- **Real-time:** Socket.IO (FeathersJS client exists)
- **Deployment:** Docker Compose, Firebase Hosting

### NFR-002: Performance
- หน้า Inbox โหลดภายใน 2 วินาที
- Org Chart render ได้ 500+ nodes

### NFR-003: Security
- JWT Authentication
- Role-based access control (RBAC)
- HTTPS only in production

### NFR-004: Browser Support
- Chrome, Firefox, Edge (latest 2 versions)
- Mobile responsive (read-only)
