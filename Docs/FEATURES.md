# FEATURES.md

รายละเอียดฟีเจอร์ที่ต้องพัฒนาสำหรับระบบ PieFlow Workflow Management System

---

## 🏢 1. Organization & Identity Management

### 1.1 Dynamic Organizational Chart
**Status:** ❌ Not Implemented
**Priority:** 🔴 Critical (Foundation)

**Requirements:**
- รองรับโครงสร้างแบบ Hierarchy (CEO → Director → Manager → Staff)
- รองรับ Multi-Branch และ Multi-Company
- กำหนด Acting Position (รักษาการแทน) ได้

**Technical Implementation:**
- **Database Schema:**
  ```javascript
  Organization {
    id, name, type: "company|branch",
    parent_id (self-reference)
  }

  Position {
    id, title, organization_id,
    level (int), parent_position_id,
    acting_user_id?, acting_start_date?, acting_end_date?
  }

  User {
    id, name, email, position_id,
    manager_id (reference to User)
  }
  ```

- **Frontend Components:**
  - `OrgChartViewer.jsx` — D3.js/ReactFlow tree visualization
  - `PositionEditor.jsx` — CRUD for positions with hierarchy selector
  - `ActingPositionModal.jsx` — assign temporary position holder

**API Endpoints:**
- `GET /api/organizations/tree` — fetch full org chart
- `POST /api/positions` — create position
- `PATCH /api/positions/:id/acting` — set acting position

---

### 1.2 Role & Group Management
**Status:** ❌ Not Implemented
**Priority:** 🔴 Critical

**Requirements:**
- **Static Roles:** กลุ่มคนแบบระบุตัวตนชัดเจน (เช่น "IT Committee", "HR Admin")
- **Dynamic Roles (Relative Roles):** ระบบหาคนอัตโนมัติตามบริบท
  - "Manager of Requester"
  - "HOD of Requester" (Head of Department)
  - "CEO of Requester's Company"

**Technical Implementation:**
- **Database Schema:**
  ```javascript
  Role {
    id, name, type: "static|dynamic",
    members?: [user_id] (for static),
    resolution_rule?: "manager|hod|ceo" (for dynamic)
  }
  ```

- **Role Resolution Engine:**
  ```javascript
  class RoleResolver {
    async resolve(roleId, contextUserId) {
      if (role.type === 'static') return role.members;

      // Dynamic resolution
      switch(role.resolution_rule) {
        case 'manager':
          return await db.users.findById(contextUserId).manager;
        case 'hod':
          const dept = await getDepartment(contextUserId);
          return dept.head;
        case 'ceo':
          const company = await getCompany(contextUserId);
          return company.ceo;
      }
    }
  }
  ```

- **Frontend Components:**
  - `RoleManager.jsx` — list/create roles
  - `StaticRoleEditor.jsx` — assign users to static role
  - `DynamicRoleBuilder.jsx` — configure resolution rules with visual builder

**API Endpoints:**
- `GET /api/roles` — list all roles
- `POST /api/roles` — create role (static or dynamic)
- `POST /api/roles/:id/resolve` — preview who would be assigned based on context

---

### 1.3 Delegation & Out of Office
**Status:** ❌ Not Implemented
**Priority:** 🟡 High

**Requirements:**
- ตั้งช่วงเวลาลางาน/ไม่อยู่
- กำหนดผู้รับมอบหมาย (Delegatee) — ทั้งหมดหรือเฉพาะบาง Process
- Log ชัดเจน "อนุมัติโดย B (ในนาม A)"

**Technical Implementation:**
- **Database Schema:**
  ```javascript
  Delegation {
    id, user_id (owner),
    delegatee_id, start_date, end_date,
    scope: "all|specific",
    process_ids?: [id] (if scope=specific)
  }

  ApprovalLog {
    ..., approved_by_user_id,
    on_behalf_of_user_id? (if delegated)
  }
  ```

- **Middleware:**
  ```javascript
  async function applyDelegation(userId, action) {
    const activeDelegation = await Delegation.findActive(userId);
    if (activeDelegation) {
      return {
        executor: activeDelegation.delegatee_id,
        onBehalfOf: userId
      };
    }
    return { executor: userId };
  }
  ```

- **Frontend Components:**
  - `DelegationSettings.jsx` — calendar-based delegation setup
  - `DelegationBadge.jsx` — visual indicator in approval logs

**API Endpoints:**
- `POST /api/users/:id/delegations` — create delegation
- `GET /api/users/:id/delegations/active` — check current delegation

---

## 🎨 2. Form Designer

### 2.1 Drag & Drop Form Builder
**Status:** ⚠️ Partially Implemented (ReactFlow exists but not form-specific)
**Priority:** 🔴 Critical

**Requirements:**
- ลาก Field types: Text, Number, Date, Dropdown, File Upload, Checkbox, Radio
- จัด Layout (columns, sections)
- กำหนด Validation Rules (required, min/max, regex)

**Technical Implementation:**
- **Database Schema:**
  ```javascript
  Form {
    id, name, version,
    fields: [{
      id, type, label, placeholder,
      validation: { required, min, max, pattern },
      position: { x, y, width }
    }]
  }
  ```

- **Frontend Components:**
  - `FormDesigner.jsx` — drag-drop canvas (reuse ReactFlow infrastructure)
  - `FieldPalette.jsx` — sidebar with draggable field types
  - `FieldPropertyEditor.jsx` — right panel for field config
  - `FormPreview.jsx` — live preview of form

- **Field Components:**
  - `TextField.jsx`, `NumberField.jsx`, `DateField.jsx`, `DropdownField.jsx`, `FileUploadField.jsx`

**API Endpoints:**
- `POST /api/forms` — save form design
- `GET /api/forms/:id/render` — get form schema for rendering

---

### 2.2 Visibility & Logic Rules
**Status:** ❌ Not Implemented
**Priority:** 🟡 High

**Requirements:**
- Show/Hide fields ตามเงื่อนไข (if field_A === "value" then show field_B)
- Disable/Read-only fields ตาม Workflow State

**Technical Implementation:**
- **Rule Engine:**
  ```javascript
  FormLogic {
    rules: [{
      trigger_field_id,
      condition: { operator: "==|>|<|contains", value },
      actions: [{
        type: "show|hide|enable|disable",
        target_field_id
      }]
    }]
  }
  ```

- **Frontend:**
  - `LogicRuleBuilder.jsx` — visual rule builder (If-Then-Else)
  - React state management to apply rules dynamically

---

### 2.3 Advanced Calculations (Formulas)
**Status:** ❌ Not Implemented
**Priority:** 🟡 High

**Requirements:**
- สูตรแบบ Excel: `Total = Qty * Price * (1 + Vat/100)`
- Auto-calculate on field change

**Technical Implementation:**
- **Formula Engine:**
  ```javascript
  import { evaluate } from 'mathjs';

  function calculateField(formula, formData) {
    // Replace field names with values
    const expression = formula.replace(
      /\{(\w+)\}/g,
      (_, field) => formData[field] || 0
    );
    return evaluate(expression);
  }
  ```

- **Frontend:**
  - `FormulaEditor.jsx` — Monaco Editor or simple text input with field picker

---

### 2.4 External Data Source (Lookup)
**Status:** ❌ Not Implemented
**Priority:** 🟢 Medium

**Requirements:**
- Dropdown ดึงข้อมูลจาก Database/API
- Auto-fill fields (พิมพ์รหัสพนักงาน → ชื่อ-นามสกุลขึ้นอัตโนมัติ)

**Technical Implementation:**
- **Database Schema:**
  ```javascript
  DataSource {
    id, name, type: "api|database",
    config: { url, query, mapping }
  }

  Field {
    ..., data_source_id?,
    auto_fill_mapping?: { source_field → target_field }
  }
  ```

- **Frontend:**
  - `DataSourceManager.jsx` — configure external sources
  - `AsyncDropdown.jsx` — autocomplete with debounced API calls

---

## 🕸️ 3. Workflow Designer

### 3.1 Visual Process Modeler
**Status:** ✅ Partially Implemented (ReactFlow canvas exists)
**Priority:** 🔴 Critical

**Requirements:**
- Node types: Start, Task, Decision, End, Parallel Gateway
- ลาก-วางเชื่อม nodes

**Current Implementation:**
- `/frontend/src/FlowEg/Flow.jsx` — ReactFlow canvas
- Custom nodes: StateNode, ActionNode, RoleNode

**Enhancements Needed:**
- Add Decision Node (diamond shape) for conditional routing
- Add Parallel Gateway for concurrent tasks
- Improve edge labeling (show conditions)

---

### 3.2 State & Transition Logic
**Status:** ⚠️ Basic Structure Exists
**Priority:** 🔴 Critical

**Requirements:**
- Routing Logic: เงื่อนไข (if amount > 50000 → path_A else path_B)
- Loop Back: ส่งกลับแก้ไข (Rework)

**Technical Implementation:**
- **Edge Schema:**
  ```javascript
  Edge {
    id, source_node_id, target_node_id,
    condition?: {
      field, operator, value
    },
    priority: int (for multiple conditions)
  }
  ```

- **Routing Engine:**
  ```javascript
  function evaluateTransition(edge, formData) {
    if (!edge.condition) return true;
    const { field, operator, value } = edge.condition;
    return evalCondition(formData[field], operator, value);
  }
  ```

- **Frontend:**
  - `EdgePropertyEditor.jsx` — set conditions on edges
  - Visual indicator for conditional edges (different colors)

---

### 3.3 Permission Matrix per Node
**Status:** ❌ Not Implemented
**Priority:** 🔴 Critical

**Requirements:**
- แต่ละ Node กำหนด: View / Edit / Approve / Reject / Comment Only
- ผูกกับ Role (static หรือ dynamic)

**Technical Implementation:**
- **Node Schema:**
  ```javascript
  WorkflowNode {
    id, type, label,
    permissions: [{
      role_id,
      actions: ["view", "edit", "approve", "reject", "comment"]
    }]
  }
  ```

- **Frontend:**
  - `NodePermissionEditor.jsx` — table with roles × actions checkboxes
  - Integrated into right panel when node selected

---

### 3.4 Version Control (Process Versioning)
**Status:** ❌ Not Implemented
**Priority:** 🔴 Critical

**Requirements:**
- Draft vs Published versions
- Running instances ใช้ flow version ไหน
- Migration option

**Technical Implementation:**
- **Database Schema:**
  ```javascript
  Workflow {
    id, name, current_version_id
  }

  WorkflowVersion {
    id, workflow_id, version_number,
    status: "draft|published|archived",
    definition: JSON (nodes, edges),
    published_at?, published_by?
  }

  WorkflowInstance {
    id, workflow_id, version_id (snapshot ตอนเริ่ม),
    current_node_id, status: "running|completed|cancelled"
  }
  ```

- **Publish Logic:**
  ```javascript
  async function publishVersion(versionId) {
    const version = await WorkflowVersion.findById(versionId);
    const workflow = await Workflow.findById(version.workflow_id);

    // Archive old published version
    await WorkflowVersion.updateMany(
      { workflow_id, status: 'published' },
      { status: 'archived' }
    );

    // Publish new
    version.status = 'published';
    version.published_at = new Date();
    workflow.current_version_id = versionId;

    await Promise.all([version.save(), workflow.save()]);
  }
  ```

- **Frontend:**
  - `VersionManager.jsx` — list versions with publish/archive actions
  - `MigrationModal.jsx` — migrate running instances to new version

---

### 3.5 SLA & Timeout Settings
**Status:** ❌ Not Implemented
**Priority:** 🟡 High

**Requirements:**
- กำหนดเวลาต่อ Node (เช่น 2 วัน)
- Action on timeout: Notify / Auto-approve / Escalate

**Technical Implementation:**
- **Node Schema:**
  ```javascript
  WorkflowNode {
    ..., sla: {
      duration_hours: int,
      on_timeout: "notify|auto_approve|escalate",
      escalate_to_role_id?
    }
  }
  ```

- **Background Job:**
  ```javascript
  // Cron job ทุก 15 นาที
  async function checkSLAViolations() {
    const instances = await WorkflowInstance.find({
      status: 'running',
      'current_node.deadline': { $lt: new Date() }
    });

    for (const instance of instances) {
      const node = instance.getCurrentNode();
      switch(node.sla.on_timeout) {
        case 'notify':
          await sendNotification(instance.assignee);
          break;
        case 'auto_approve':
          await executeTransition(instance, 'auto_approved');
          break;
        case 'escalate':
          instance.assignee = await resolveRole(node.sla.escalate_to_role_id);
          break;
      }
    }
  }
  ```

- **Frontend:**
  - `SLAEditor.jsx` — duration picker + timeout action selector

---

## ✅ 4. Process Execution

### 4.1 Smart Inbox / My Tasks
**Status:** ❌ Not Implemented
**Priority:** 🔴 Critical

**Requirements:**
- แยก "To Do" (งานที่ต้องทำ) กับ "My Requests" (งานที่ขอไป)
- Filter: ด่วน, ใกล้หมดอายุ, ประเภทงาน
- Sort: วันที่, SLA remaining

**Technical Implementation:**
- **API Endpoints:**
  ```javascript
  GET /api/tasks/inbox?filter=urgent&sort=-created_at
  GET /api/tasks/my-requests?status=pending
  ```

- **Frontend:**
  - `TaskInbox.jsx` — Ant Design Table with filters
  - `TaskCard.jsx` — card view for mobile
  - `FilterPanel.jsx` — advanced filters

---

### 4.2 Action Buttons
**Status:** ⚠️ Basic buttons exist in ActionNode
**Priority:** 🔴 Critical

**Requirements:**
- Dynamic buttons ตาม Workflow Node config (Approve, Reject, Send Back, Custom actions)
- Conditional visibility (role-based)

**Technical Implementation:**
- **Button Rendering:**
  ```javascript
  function TaskActions({ instance, currentNode, user }) {
    const userRoles = await getUserRoles(user.id, instance.requester_id);
    const allowedActions = currentNode.permissions
      .filter(p => userRoles.includes(p.role_id))
      .flatMap(p => p.actions);

    return (
      <>
        {allowedActions.includes('approve') && <Button>Approve</Button>}
        {allowedActions.includes('reject') && <Button>Reject</Button>}
      </>
    );
  }
  ```

---

### 4.3 Bulk Approval
**Status:** ❌ Not Implemented
**Priority:** 🟢 Medium

**Requirements:**
- เลือกหลายรายการ
- Approve/Reject พร้อมกัน

**Technical Implementation:**
- **Frontend:**
  - Table with row selection (Ant Design built-in)
  - `BulkActionBar.jsx` — floating action bar

- **API:**
  ```javascript
  POST /api/tasks/bulk-action
  {
    task_ids: [id1, id2, id3],
    action: "approve|reject",
    comment?: string
  }
  ```

---

## 💬 5. Collaboration & Communication

### 5.1 Contextual Chat Stream
**Status:** ❌ Not Implemented
**Priority:** 🔴 Critical

**Requirements:**
- Chat ผูกกับ Workflow Instance (Request ID)
- History Thread: ข้อความ + System Logs แทรกตามเวลา
- Real-time updates (WebSocket)

**Technical Implementation:**
- **Database Schema:**
  ```javascript
  Message {
    id, instance_id,
    type: "user_message|system_log",
    user_id?, content,
    created_at
  }
  ```

- **Frontend:**
  - `ChatPanel.jsx` — message list with auto-scroll
  - `MessageInput.jsx` — text area with send button
  - `SystemLogItem.jsx` — styled system event (e.g., "✓ Approved by John")

- **WebSocket:**
  ```javascript
  // FeathersJS real-time events
  client.service('messages').on('created', message => {
    if (message.instance_id === currentInstanceId) {
      appendMessage(message);
    }
  });
  ```

---

### 5.2 Mentions & Notifications
**Status:** ❌ Not Implemented
**Priority:** 🟡 High

**Requirements:**
- `@username` หรือ `@RoleName` mention
- ส่ง notification เฉพาะคนที่ถูก mention

**Technical Implementation:**
- **Mention Parser:**
  ```javascript
  function parseMentions(text) {
    const mentions = [];
    text.replace(/@(\w+)/g, (match, name) => {
      mentions.push({ type: detectType(name), name });
    });
    return mentions;
  }
  ```

- **Notification Service:**
  ```javascript
  async function notifyMentions(message) {
    const mentions = parseMentions(message.content);
    for (const mention of mentions) {
      const users = await resolveMention(mention);
      await Notification.create({
        user_ids: users,
        message: `${message.user.name} mentioned you`,
        link: `/tasks/${message.instance_id}`
      });
    }
  }
  ```

---

### 5.3 File Attachment in Chat
**Status:** ❌ Not Implemented
**Priority:** 🟢 Medium

**Requirements:**
- แนบรูป/เอกสารในแชท (แยกจาก form attachments)

**Technical Implementation:**
- **Schema:**
  ```javascript
  Message {
    ..., attachments: [{
      filename, url, size, mime_type
    }]
  }
  ```

- **Upload:**
  - Use existing file upload infrastructure
  - Store in separate folder `/chat-attachments/`

---

### 5.4 Private Note vs Public Comment
**Status:** ❌ Not Implemented
**Priority:** 🟡 High

**Requirements:**
- Public: ทุกคนเห็น
- Internal Note: เฉพาะผู้อนุมัติเห็น

**Technical Implementation:**
- **Schema:**
  ```javascript
  Message {
    ..., visibility: "public|internal"
  }
  ```

- **Access Control:**
  ```javascript
  function filterMessages(messages, user, instance) {
    return messages.filter(msg => {
      if (msg.visibility === 'public') return true;
      return user.isApproverFor(instance);
    });
  }
  ```

---

## 📊 6. Dashboard & Reporting

### 6.1 Operational Dashboard
**Status:** ❌ Not Implemented
**Priority:** 🟡 High

**Requirements:**
- Real-time workload per department/person
- Pending tasks count
- Charts: daily submissions, approval rates

**Technical Implementation:**
- **Frontend:**
  - `Dashboard.jsx` — grid layout with chart widgets
  - Chart library: Recharts or Chart.js
  - Widgets: `PendingTasksWidget`, `SLAStatusWidget`, `VolumeChartWidget`

- **API:**
  ```javascript
  GET /api/analytics/workload?group_by=department
  GET /api/analytics/pending-count
  ```

---

### 6.2 Performance Analytics (SLA Report)
**Status:** ❌ Not Implemented
**Priority:** 🟢 Medium

**Requirements:**
- Bottleneck Analysis: ขั้นตอนไหนช้าที่สุด
- Average Resolution Time

**Technical Implementation:**
- **Analytics Queries:**
  ```javascript
  // Average time per node
  SELECT node_id, AVG(completed_at - started_at) as avg_duration
  FROM node_executions
  GROUP BY node_id;

  // Bottleneck (longest average)
  ORDER BY avg_duration DESC LIMIT 5;
  ```

- **Frontend:**
  - `BottleneckChart.jsx` — bar chart
  - `ResolutionTimeTable.jsx` — per workflow type

---

### 6.3 Custom Report Generator
**Status:** ❌ Not Implemented
**Priority:** 🟢 Medium

**Requirements:**
- เลือก columns
- Export Excel/CSV

**Technical Implementation:**
- **Frontend:**
  - `ReportBuilder.jsx` — column selector + preview
  - Export using `xlsx` library

- **API:**
  ```javascript
  POST /api/reports/export
  { columns: ["id", "requester", "status", "created_at"] }
  → Response: file download
  ```

---

## 🛡️ 7. Audit & Security

### 7.1 Granular Audit Trail
**Status:** ❌ Not Implemented
**Priority:** 🔴 Critical

**Requirements:**
- Log: Who, What, When, Change Log (old → new value)
- IP Address, Device

**Technical Implementation:**
- **Database Schema:**
  ```javascript
  AuditLog {
    id, user_id, ip_address, user_agent,
    action: "create|edit|approve|view",
    entity_type, entity_id,
    changes?: { field, old_value, new_value }[],
    timestamp
  }
  ```

- **Middleware:**
  ```javascript
  app.use(async (req, res, next) => {
    const originalJson = res.json;
    res.json = function(data) {
      if (req.method !== 'GET') {
        AuditLog.create({
          user_id: req.user.id,
          action: req.method,
          entity_type: req.baseUrl,
          ip_address: req.ip,
          user_agent: req.headers['user-agent']
        });
      }
      originalJson.call(this, data);
    };
    next();
  });
  ```

- **Frontend:**
  - `AuditLogViewer.jsx` — timeline view with filters

---

### 7.2 Digital Signature / E-Signature
**Status:** ❌ Not Implemented
**Priority:** 🟢 Medium

**Requirements:**
- เก็บภาพลายเซ็น
- Certificate verification

**Technical Implementation:**
- **Schema:**
  ```javascript
  ApprovalLog {
    ..., signature?: {
      type: "image|certificate",
      data: base64|cert_hash,
      signed_at
    }
  }
  ```

- **Frontend:**
  - `SignaturePad.jsx` — canvas drawing (use `react-signature-canvas`)
  - `SignatureModal.jsx` — require signature before approve

---

## 🔌 8. Integration & Automation

### 8.1 PDF Generation
**Status:** ❌ Not Implemented
**Priority:** 🟡 High

**Requirements:**
- Template-based PDF (Word/PDF template)
- Auto-fill form data
- Include signatures

**Technical Implementation:**
- **PDF Library:** Puppeteer or PDFKit
- **Template Engine:**
  ```javascript
  async function generatePDF(instanceId, templateId) {
    const data = await WorkflowInstance.findById(instanceId);
    const template = await Template.findById(templateId);

    const html = renderTemplate(template.html, data);
    const pdf = await puppeteer.launch()
      .then(browser => browser.newPage())
      .then(page => page.setContent(html))
      .then(page => page.pdf());

    return pdf;
  }
  ```

---

### 8.2 Webhooks & API
**Status:** ❌ Not Implemented
**Priority:** 🟡 High

**Requirements:**
- **Outbound:** ยิง webhook เมื่อ status change
- **Inbound:** รับ API สร้าง instance

**Technical Implementation:**
- **Webhook Config:**
  ```javascript
  Webhook {
    id, workflow_id,
    trigger: "on_approve|on_reject|on_complete",
    url, method: "POST",
    headers?: {}, body_template?: string
  }
  ```

- **Trigger Logic:**
  ```javascript
  async function onStatusChange(instance, newStatus) {
    const webhooks = await Webhook.find({
      workflow_id: instance.workflow_id,
      trigger: `on_${newStatus}`
    });

    for (const webhook of webhooks) {
      await axios.post(webhook.url, {
        instance_id: instance.id,
        status: newStatus,
        data: instance.form_data
      });
    }
  }
  ```

- **Inbound API:**
  ```javascript
  POST /api/webhooks/create-instance
  {
    workflow_id, form_data,
    api_key: "xxx" (authentication)
  }
  ```

---

## 📋 Implementation Roadmap

### Phase 1: Foundation (Months 1-2)
- ✅ 1.1 Dynamic Org Chart
- ✅ 1.2 Role Management (Static + Dynamic)
- ✅ 2.1 Form Designer
- ✅ 3.1 Visual Process Modeler (enhance existing)
- ✅ 3.3 Permission Matrix
- ✅ 3.4 Version Control
- ✅ 7.1 Audit Trail

### Phase 2: Core Workflow (Months 3-4)
- ✅ 3.2 State & Transition Logic
- ✅ 4.1 Smart Inbox
- ✅ 4.2 Action Buttons
- ✅ 5.1 Contextual Chat
- ✅ 2.2 Visibility Rules

### Phase 3: Advanced Features (Months 5-6)
- ✅ 1.3 Delegation
- ✅ 2.3 Formulas
- ✅ 3.5 SLA & Timeout
- ✅ 5.2 Mentions & Notifications
- ✅ 5.4 Private Notes
- ✅ 6.1 Dashboard

### Phase 4: Integration & Polish (Months 7-8)
- ✅ 2.4 External Data Sources
- ✅ 4.3 Bulk Approval
- ✅ 6.2 Performance Analytics
- ✅ 6.3 Custom Reports
- ✅ 8.1 PDF Generation
- ✅ 8.2 Webhooks & API
- ✅ 7.2 Digital Signature

---

## 🛠️ Technical Stack Recommendations

### Backend (Need to Implement)
```yaml
Framework: FeathersJS v5 (already integrated in frontend)
Database: PostgreSQL (complex queries) + Redis (caching, real-time)
ORM: Sequelize or TypeORM
Auth: JWT + FeathersJS Authentication
WebSocket: Socket.IO (already integrated)
File Storage: MinIO or AWS S3
Background Jobs: Bull (Redis-based queue)
```

### Frontend (Current + Enhancements)
```yaml
Current: React 18 + Vite + Redux Toolkit + ReactFlow + Ant Design + FluentUI
Add:
  - Recharts (dashboard charts)
  - Monaco Editor (formula editor)
  - react-signature-canvas (e-signature)
  - xlsx (Excel export)
  - date-fns (date handling)
Remove Redundancy: Choose either Ant Design OR FluentUI (recommend Ant Design)
```

### DevOps
```yaml
Current: Docker Compose
Add:
  - CI/CD: GitHub Actions
  - Testing: Jest + React Testing Library
  - E2E: Playwright
  - Monitoring: Sentry (error tracking)
  - Logging: Winston
```

---

## 📝 Notes

- ระบบปัจจุบันมี frontend structure ที่ดี (ReactFlow, Redux)
- Backend ยังไม่มีเลย — ต้องสร้างใหม่ทั้งหมด
- หลาย features ต้องอาศัย backend (auth, database, real-time)
- แนะนำเริ่มจาก Phase 1 foundation ก่อน
- FeathersJS client ใน frontend พร้อมแล้ว — backend ควรใช้ FeathersJS server ให้ match
