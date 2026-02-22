# REQUIREMENTS.md

สรุป Requirements ของระบบ PieFlow Workflow Management System

---

## REQ-001: Organization & Identity Management

### REQ-001.1: Dynamic Organizational Chart
- โครงสร้างแบบ Hierarchy: Company → C-Suite → ส่วน (Division) → หัวหน้าส่วน → แผนก (Department) → หัวหน้าแผนก → Team
- รองรับ Multi-Branch และ Multi-Company
- กำหนด Acting Position (รักษาการแทน) ได้
- Block types: company, branch, department, position
- Position ผูก Role ได้หลาย roles, ผูก Job Title (master data)
- แสดง Staff บน Position blocks

### REQ-001.2: Role & Group Management
- Static Roles: กลุ่มระบุตัวชัดเจน (เช่น "IT Committee", "HR Admin")
- Dynamic Roles (Relative Roles): ระบบหาคนอัตโนมัติตามบริบท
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

### REQ-002.1: Drag & Drop Form Builder
- ลาก Field types: Text, Number, Date, Dropdown, File Upload, Checkbox, Radio
- จัด Layout (columns, sections)
- กำหนด Validation Rules (required, min/max, regex)
- ใช้ @bpmn-io/form-js เป็น editor

### REQ-002.2: Visibility & Logic Rules
- Show/Hide fields ตามเงื่อนไข
- Disable/Read-only fields ตาม Workflow State

### REQ-002.3: Advanced Calculations (Formulas)
- สูตรแบบ Excel: `Total = Qty * Price * (1 + Vat/100)`
- Auto-calculate on field change

### REQ-002.4: External Data Source (Lookup)
- Dropdown ดึงข้อมูลจาก Database/API
- Auto-fill fields (พิมพ์รหัสพนักงาน → ชื่อ-นามสกุลขึ้นอัตโนมัติ)

---

## REQ-003: Workflow Designer

### REQ-003.1: Visual Process Modeler
- Node types: Start, Task, Decision, End, Parallel Gateway
- ลาก-วางเชื่อม nodes ด้วย ReactFlow
- Custom nodes: StateNode, ActionNode, RoleNode

### REQ-003.2: State & Transition Logic
- Routing Logic: เงื่อนไข (if amount > 50000 → path_A else path_B)
- Loop Back: ส่งกลับแก้ไข (Rework)

### REQ-003.3: Permission Matrix per Node
- แต่ละ Node กำหนด: View / Edit / Approve / Reject / Comment Only
- ผูกกับ Role (static หรือ dynamic)

### REQ-003.4: Version Control (Process Versioning)
- Draft vs Published versions
- Running instances ใช้ flow version ที่เริ่มต้น
- Migration option สำหรับย้ายไป version ใหม่

### REQ-003.5: SLA & Timeout Settings
- กำหนดเวลาต่อ Node (เช่น 2 วัน)
- Action on timeout: Notify / Auto-approve / Escalate

---

## REQ-004: Process Execution

### REQ-004.1: Smart Inbox / My Tasks
- แยก "To Do" (งานที่ต้องทำ) กับ "My Requests" (งานที่ขอไป)
- Filter: ด่วน, ใกล้หมดอายุ, ประเภทงาน
- Sort: วันที่, SLA remaining

### REQ-004.2: Action Buttons
- Dynamic buttons ตาม Workflow Node config (Approve, Reject, Send Back)
- Conditional visibility (role-based)

### REQ-004.3: Bulk Approval
- เลือกหลายรายการ Approve/Reject พร้อมกัน

---

## REQ-005: Collaboration & Communication

### REQ-005.1: Contextual Chat Stream
- Chat ผูกกับ Workflow Instance (Request ID)
- History Thread: ข้อความ + System Logs แทรกตามเวลา
- Real-time updates (WebSocket)

### REQ-005.2: Mentions & Notifications
- @username หรือ @RoleName mention
- ส่ง notification เฉพาะคนที่ถูก mention

### REQ-005.3: File Attachment in Chat
- แนบรูป/เอกสารในแชท

### REQ-005.4: Private Note vs Public Comment
- Public: ทุกคนเห็น
- Internal Note: เฉพาะผู้อนุมัติเห็น

---

## REQ-006: Dashboard & Reporting

### REQ-006.1: Operational Dashboard
- Real-time workload per department/person
- Pending tasks count
- Charts: daily submissions, approval rates

### REQ-006.2: Performance Analytics (SLA Report)
- Bottleneck Analysis: ขั้นตอนไหนช้าที่สุด
- Average Resolution Time

### REQ-006.3: Custom Report Generator
- เลือก columns, Export Excel/CSV

---

## REQ-007: Audit & Security

### REQ-007.1: Granular Audit Trail
- Log: Who, What, When, Change Log (old → new value)
- IP Address, Device

### REQ-007.2: Digital Signature / E-Signature
- เก็บภาพลายเซ็น
- Certificate verification

---

## REQ-008: Integration & Automation

### REQ-008.1: PDF Generation
- Template-based PDF
- Auto-fill form data + signatures

### REQ-008.2: Webhooks & API
- Outbound: ยิง webhook เมื่อ status change
- Inbound: รับ API สร้าง instance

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
