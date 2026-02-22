# Docs/

เอกสารโปรเจค PieFlow — แต่ละไฟล์มีหน้าที่ต่างกัน ดูรายละเอียดด้านล่าง

---

## ไฟล์ในโฟลเดอร์นี้

### REQUIREMENTS.md
**สิ่งที่ระบบต้องทำได้** — รวม requirements ทั้ง 8 modules (REQ-001 ถึง REQ-008) + Non-Functional Requirements อ่านไฟล์นี้เพื่อเข้าใจ scope ทั้งหมดของโปรเจค

### FEATURES.md
**รายละเอียดทางเทคนิค** ของแต่ละ feature — มี status, priority, database schema, code snippets, API endpoints, frontend components ที่ต้องสร้าง รวมถึง implementation roadmap อ่านไฟล์นี้ตอนจะลงมือ implement

### FUNCTIONS.md
**บันทึกงานที่ทำ** — ทุกครั้งที่ได้รับ prompt สั่งงาน จะบันทึกเป็น FN-xxx จัดกลุ่มตาม feature number (เช่น FN-001 อยู่ใน [1.1]) พร้อม status (pending/in-progress/done) อ่านไฟล์นี้เพื่อดูว่าทำอะไรไปแล้วบ้าง

### BUGS.md
**บันทึก bugs** — ทุก bug ที่พบระหว่างทำงาน บันทึกเป็น BUG-xxx ผูกกับ feature number พร้อม status (open/fixed/wontfix) และวิธีแก้ อ่านไฟล์นี้เพื่อดู known issues

---

## ความสัมพันธ์ระหว่างไฟล์

```
REQUIREMENTS.md    "ต้องทำอะไร"     (What)
       ↓
FEATURES.md        "ทำยังไง"         (How — technical spec)
       ↓
FUNCTIONS.md       "ทำแล้วอะไรบ้าง"  (Done — work log)
       ↓
BUGS.md            "พังตรงไหน"       (Issues — bug tracker)
```

## หมายเหตุ

- `Project_Spec.md` เดิมถูก merge เข้า `REQUIREMENTS.md` แล้ว (เนื้อหาซ้ำซ้อนกัน)
- Claude Code ใช้ FEATURES.md ในการระบุ feature number เมื่อได้รับ prompt (ดู CLAUDE.md > Tracking Instructions)
