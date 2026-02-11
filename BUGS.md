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

---

## [New — Staff Management]

_(ยังไม่มี bug ที่บันทึก)_
