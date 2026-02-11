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

---

## [Testing]

### FN-009: Playwright E2E Tests
- **Prompt:** ติดตั้ง Playwright และเขียน test cases ครอบคลุม แล้วรันเทส
- **Status:** done
- **Details:**
  - 54 test cases: navigation (4), orgchart (16), orgchart-unsaved (4), staff (14), api (16)
  - All passing
