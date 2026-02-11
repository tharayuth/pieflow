# BUGS.md

บันทึก bugs ที่พบ โดยจัดกลุ่มตาม FEATURES.md

---

## [1.1] Dynamic Organizational Chart

### BUG-001: useBlocker requires data router
- **Reported:** 2026-02-11
- **Status:** fixed
- **Feature:** 1.1 (FN-004)
- **Description:** `useBlocker` hook ใช้กับ `BrowserRouter` ไม่ได้ — error: "useBlocker must be used within a data router"
- **Fix:** เปลี่ยน App.jsx จาก `<BrowserRouter>` เป็น `createBrowserRouter()` + `<RouterProvider>` พร้อม Layout component ใช้ `<Outlet />`

### BUG-002: Undo/Redo ไม่ทำงานหลัง drag node
- **Reported:** 2026-02-11
- **Status:** fixed
- **Feature:** 1.1 (FN-004)
- **Description:** หลัง drag node แล้วปล่อย ปุ่ม undo/redo ยังกดไม่ได้
- **Fix:**
  1. ReactFlow drag-end event มี `{ type: "position", dragging: false }` แต่ไม่มี `position` property → ใช้ `draggingRef` track state แทน
  2. useState-based history มี stale closure → เปลี่ยนเป็น useRef arrays (pastRef/futureRef) + histVer counter

### BUG-003: Undo/Redo ทำได้ขั้นเดียว หรือไม่ครบตาม changes
- **Reported:** 2026-02-11
- **Status:** fixed
- **Feature:** 1.1 (FN-010)
- **Description:** Undo/redo ทำงานได้แค่ 1 ขั้น หรือ snapshot ซ้ำกันทำให้ข้ามขั้นตอน
- **Fix:**
  1. เปลี่ยนจาก `skipNextPush` เป็น `suppressHistory` ref — undo/redo suppress ทุก history push ระหว่าง apply
  2. เพิ่ม `snapshotEqual()` ป้องกัน duplicate snapshot ใน history stack
  3. undo/redo บันทึก current state เข้า future/past ก่อน apply snapshot (แทนที่จะ push ก่อน pop)
  4. ใช้ `requestAnimationFrame` reset suppressHistory หลัง React re-render

### BUG-004: กรอบสีน้ำเงินซ้อนใน BlockModal — Job Title / Role select
- **Reported:** 2026-02-11
- **Status:** fixed
- **Feature:** 1.1 (FN-013)
- **Description:** AutoComplete component ใน BlockModal มี focus outline สีน้ำเงินซ้อนกับ border ทำให้ดูผิดปกติ — CSS override จาก FN-012 ยังไม่ครอบคลุม AutoComplete inner input
- **Fix:** เปลี่ยนจาก AutoComplete เป็น Select (showSearch) ทั้ง Job Title และ Role — Select component ไม่มีปัญหา nested focus outline + เพิ่ม CSS selectors: `.ant-select-open`, `.ant-select-focused:not(.ant-select-disabled)`, `border-color: #d9d9d9`

---

## [New — Staff Management]

_(ยังไม่มี bug ที่บันทึก)_
