# FUNCTIONS.md

บันทึก functions/งานที่ได้รับจาก prompts โดยจัดกลุ่มตาม FEATURES.md

---

## [1.1] Dynamic Organizational Chart

### FN-001: OrgChart Redesign — Block + Role + Manual Save/Load
- **Prompt:** เปลี่ยนจาก relational CRUD (Organization/Position/User) เป็น free-form JSON-based editor ใช้ ReactFlow blocks พร้อม manual save/load
- **Status:** done
- **Details:**
  - Backend: OrgChart model เก็บ nodes/edges เป็น JSON
  - Frontend: BlockNode, BlockModal, Save/Load buttons
  - ลบ Organization/Position models เดิม

### FN-002: เพิ่ม Position Type + Role Tags
- **Prompt:** เพิ่ม Position type, Position เท่านั้นกำหนด Role ได้, Role เก็บเป็น Tag ในฐานข้อมูล (reusable), Position ใช้ icon คน, Department ใช้ icon อื่น
- **Status:** done
- **Details:**
  - 4 block types: company, branch, department, position
  - Role model แยกตาราง, AutoComplete ใน BlockModal
  - Icon: position=UserOutlined, department=TeamOutlined, company=BankOutlined, branch=ApartmentOutlined

### FN-003: แสดง Staff บน Position Blocks
- **Prompt:** Position ที่มี staff 1 คนแสดงชื่อ, มากกว่า 1 คนแสดงจำนวนที่คลิกเปิด dialog ตารางรายชื่อ
- **Status:** done
- **Details:**
  - BlockNode แสดง staff info
  - StaffListModal สำหรับดูรายชื่อ

### FN-004: Auto-load, Undo/Redo, Save Guard
- **Prompt:** Load อัตโนมัติ, undo/redo + keyboard shortcuts (Ctrl+Z/Y), Save button สีแดงเมื่อ dirty, dialog เตือนเมื่อเปลี่ยนเมนูโดยไม่ save
- **Status:** done
- **Details:**
  - Auto-load ด้วย useEffect on mount
  - Ref-based undo/redo history (pastRef/futureRef)
  - useBlocker + createBrowserRouter สำหรับ navigation guard
  - Save button: danger={dirty}

---

## [1.2] Role & Group Management

### FN-005: Reusable Role Tags
- **Prompt:** (ส่วนหนึ่งของ REQ-002) Role เก็บในฐานข้อมูลเป็น Tag, เพิ่ม/ลบ/ใช้ซ้ำข้าม Block ได้
- **Status:** done
- **Details:**
  - Role model: id, name (unique)
  - API: GET/POST/DELETE /api/roles
  - AutoComplete ใน BlockModal แสดง roles ที่มีอยู่

---

## [New — Staff Management]

### FN-006: Staff Module CRUD + Table
- **Prompt:** สร้าง module Staff จัดการพนักงาน CRUD, ตาราง, เลือก Position จาก Flow, สรุป hierarchy chain
- **Status:** done
- **Details:**
  - Staff model: name, email, phone, blockId, roles (JSON)
  - StaffPage: Ant Design Table with columns (Name, Email, Phone, Position, Organization Chain, Actions)
  - StaffModal: form + position selector (only position-type blocks) + multi-role select

### FN-007: Staff เลือกหลาย Role + Organization Chain แสดงชื่อพนักงาน
- **Prompt:** Staff เลือก role ได้มากกว่า 1, Organization Chain แสดงชื่อพนักงานใน position ที่มี staff
- **Status:** done
- **Details:**
  - roles เป็น JSON array (multi-select)
  - HierarchyBreadcrumb แสดง staffNames per block
  - Hierarchy API เพิ่ม staffNames field

### FN-008: Edge Deletion
- **Prompt:** เส้น edge ลบไม่ได้ ทำให้ลบได้
- **Status:** done
- **Details:**
  - เพิ่ม deleteKeyCode="Backspace" ใน ReactFlow

### FN-010: แก้ Undo/Redo ทำงานไม่ครบ + Copy Node + Job Title Master
- **Prompt:** Undo/redo ทำได้ขั้นเดียวหรือไม่ครบ, ทำให้ copy node ได้, Position type ต้องมี Job Title (master data) แสดงแทน Name
- **Status:** done
- **Details:**
  - **Undo/Redo fix:** ใช้ `suppressHistory` ref แทน `skipNextPush`, เพิ่ม `snapshotEqual()` กัน duplicate, undo/redo บันทึก current state ก่อน apply snapshot
  - **Copy Node:** Ctrl+C copy selected nodes, Ctrl+V paste, ปุ่ม Copy ใน toolbar, multi-select ด้วย Shift
  - **Job Title:** JobTitle model (master data, CRUD API), Position type ใช้ jobTitle แทน name, AutoComplete ใน BlockModal, BlockNode แสดง jobTitle

### FN-011: Selected Node กรอบชัด + Duplicate + Delete key + Load button
- **Prompt:** Select node ให้มีกรอบชัด, เปลี่ยน Copy เป็น Duplicate กดแล้ว dup ออกมาเลย, ลบ node ด้วย Del key, เพิ่มปุ่ม Load ข้าง Save กด Load แล้ว Save เคลียร์สี
- **Status:** done
- **Details:**
  - CSS `.react-flow__node.selected > div` outline 3px solid #1677ff
  - Duplicate: ปุ่ม toolbar + Ctrl+D, สร้าง node ใหม่ offset +40px จากตัวเดิม
  - Delete: Delete/Backspace key ลบ selected nodes+edges (ReactFlow built-in + pushHistory)
  - Load button: ข้าง Save, กดแล้ว reload จาก server, dirty=false, history reset
  - ปุ่ม Delete (ถังขยะ) ใน toolbar สำหรับลบ selected nodes

### FN-012: แก้กรอบสีน้ำเงินใน Modal + Job Title Management Table
- **Prompt:** Select ของ JobTitle และ Roles มีกรอบสีน้ำเงินแปลก, Job Title ควร Add Edit Delete ง่ายกว่านี้ ทำเป็นปุ่มเปิด table จัดการ
- **Status:** done
- **Feature:** 1.1
- **Details:**
  - CSS fix: scope selected outline เฉพาะ `.org-chart-canvas`, override Ant Design focus styles ใน modal
  - JobTitleModal: ตาราง CRUD (Add/Edit inline/Delete with confirm), ปุ่ม "Job Titles" ใน toolbar เปิด modal

### FN-013: แก้กรอบสีน้ำเงินซ้อนใน Modal + Job Title อ้างอิงด้วย ID
- **Prompt:** กรอบสีน้ำเงินยังซ้อนอยู่ใน Job Title/Role select, Job Title ต้องอ้างอิงด้วย id ถ้า edit ชื่อที่ Master ให้ node Position เปลี่ยนชื่อตาม
- **Status:** done
- **Feature:** 1.1
- **Details:**
  - เปลี่ยน AutoComplete → Select (showSearch) ทั้ง Job Title และ Role ใน BlockModal แก้ปัญหา focus outline ซ้อน
  - CSS เพิ่ม selector `.ant-select-open`, `.ant-select-focused:not(.ant-select-disabled)` + border-color override
  - `data.jobTitle` (name string) → `data.jobTitleId` (ID reference) ทั้งระบบ
  - `cleanNodes()` เก็บ `jobTitleId`, `BlockNode` รับ `jobTitleName` resolved จาก `jobTitleMap`
  - `StaffModal` + `StaffPage` โหลด jobTitles แยก แล้ว resolve ชื่อผ่าน `jobTitleMap`
  - เมื่อ edit ชื่อใน JobTitleModal → node Position แสดงชื่อใหม่ทันที (เพราะ resolve จาก ID)

---

## [2.1] Drag & Drop Form Builder

### FN-014: Form Management Module — CRUD + Visual Form Builder
- **Prompt:** เพิ่มเมนู Forms สำหรับจัดการฟอร์ม — ตาราง CRUD + visual form builder/designer ใช้ @bpmn-io/form-js พร้อม preview
- **Status:** done
- **Details:**
  - Backend: Form model (id, name, description, schema JSON), REST API (GET/POST/PATCH/DELETE /api/forms)
  - FormsPage: Ant Design Table with CRUD, Add Form → modal → create → navigate to builder
  - FormBuilderPage: @bpmn-io/form-js-editor visual designer, Save/Preview/Back, navigation guard (dirty state)
  - Preview: Modal with @bpmn-io/form-js-viewer rendering saved schema
  - Sidebar: Forms menu item with FormOutlined icon
  - Tests: 20 test cases (API 5, Forms Page 6, Edit/Delete 3, Builder 5, Navigation 1)

---

## [Testing]

### FN-009: Playwright E2E Tests
- **Prompt:** ติดตั้ง Playwright และเขียน test cases ครอบคลุม แล้วรันเทส
- **Status:** done
- **Details:**
  - 54 test cases: navigation (4), orgchart (16), orgchart-unsaved (4), staff (14), api (16)
  - All passing
