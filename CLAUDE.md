# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

PieFlow is a visual workflow/state diagram builder using ReactFlow. Users drag-and-drop nodes (State, Action, Role, Note) to create workflow diagrams with connections. Frontend-only currently; backend is unimplemented.

## Commands

```bash
# Development
cd frontend && npm install --legacy-peer-deps
cd frontend && npm run dev          # Vite dev server at localhost:5173

# Build
cd frontend && npm run build        # Production build to dist/
cd frontend && npm run preview      # Preview production build

# Docker
docker-compose up -d                # Start all services
docker-compose up -d --build        # Rebuild and start
```

No linting, formatting, or test infrastructure exists yet.

## Architecture

**Monorepo:** `frontend/` (React+Vite) and `backend/` (placeholder only).

### State Management
Redux Toolkit store in `frontend/src/reducers/`:
- `createDiagramSlice.js` — main slice managing `flow.nodes`, `flow.edges`, `flow.nodeIndex` (O(1) lookups by ID), `flow.nodesInClipboard`, and `flowState` (right panel visibility, selected item)
- `store.js` — configures store with `createDiagram` and `kitprice` reducers
- `initNode.js` — default node/edge templates for each type

### ReactFlow Custom Nodes (`frontend/src/diagram_items/`)
- `MainNode.jsx` — wrapper that renders the correct node type based on `data.nodeMainType`
- Node types: `StateNode`, `ActionNode`, `RoleNode`, `NoteNode`, `SubNode`
- `SourceHandle.jsx` — dynamic handles that show on hover
- `RoleEdge.jsx` — custom dashed edge for role connections
- `ButtonDynamic.jsx` — inline action buttons on nodes

### Flow Canvas (`frontend/src/FlowEg/`)
- `Flow.jsx` — main ReactFlow canvas, registers custom node/edge types, handles connections and node changes
- `NodeDragDrop.jsx` — sidebar toolbar for dragging new nodes onto canvas
- `RightPanel/` — property editor panel, renders `ActionNodeInfo` or `StateNodeInfo` based on selected node type

### Backend Client (`frontend/src/FeatherConn/`)
- `FeatherConn.jsx` — FeathersJS + Socket.IO client connecting to `localhost:3030`
- `workflow.js` / `revision.js` — service wrappers for workflow CRUD and version history
- **Note:** Contains hardcoded test credentials (kai@gmail.com/12345)

### Persistence
- LocalStorage keys: `save_fixed_id` (workflow ID), `save_state` (full diagram state)
- Backend API integration is wired but backend doesn't exist yet

## Key Patterns
- All components are functional React with hooks (no class components)
- CSS files are co-located with components (not CSS modules, just plain CSS)
- Node styles use class variants: `state-style1` through `state-style5`, `action-style1` through `action-style6`
- Mixed UI libraries: Ant Design (icons, some components) + FluentUI (right panel)
- `GlobalFuntionContext.js` provides shared functions via React Context

## Testing

```bash
# E2E Tests (Playwright)
npx playwright test                    # Run all tests
npx playwright test --reporter=list    # Run with detailed output
npx playwright test tests/api.spec.js  # Run specific test file
```

## Deployment
- Firebase Hosting configured (project: "pieflow", deploys `dist/`)
- Docker multi-stage: dev (Node 18 Alpine) and prod (Nginx Alpine)

## Tracking Instructions

**ทุกครั้งที่ได้รับ prompt สั่งงาน ต้องทำสิ่งนี้เสมอ:**

1. **ระบุ Feature** — อ่าน `Docs/FEATURES.md` เพื่อจับคู่ว่า prompt ที่สั่งมาเกี่ยวข้องกับ Feature ไหน (ใช้หมายเลข เช่น 1.1, 2.1)
2. **อัพเดต `Docs/FUNCTIONS.md`** — บันทึก function/งานใหม่ที่ได้รับ โดยจัดกลุ่มตาม Feature number จาก FEATURES.md
3. **อัพเดต `Docs/BUGS.md`** — ถ้า prompt เป็นการแจ้ง bug หรือพบ bug ระหว่างทำงาน ให้บันทึกลง BUGS.md โดยระบุ Feature ที่เกี่ยวข้อง

### Format ของ FUNCTIONS.md
```markdown
## [Feature Number] Feature Name
### FN-XXX: Short title
- **Prompt:** สรุปสิ่งที่สั่ง
- **Status:** pending | in-progress | done
- **Details:** รายละเอียด
```

### Format ของ BUGS.md
```markdown
## [Feature Number] Feature Name
### BUG-XXX: Short title
- **Reported:** วันที่
- **Status:** open | fixed | wontfix
- **Feature:** Feature number
- **Description:** อาการ
- **Fix:** วิธีแก้ (หลังแก้แล้ว)
```
