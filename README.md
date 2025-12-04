# 🚀 Jira Board UI - Task Management Dashboard (Custom Drag & Drop)

A Kanban-style task management board similar to Jira where users can create tasks and drag them between different status columns. This project demonstrates frontend UI architecture, custom drag & drop implementation, and modular React code structure.

---

## ✨ Core Features

### 📝 Create Task

- Add new task with:
  - Task Title
  - Description
  - Tag (`DEV`, `QA`, `PO`, etc.)
  - Status (Ready for Dev / In Progress / Ready for Test / Closed)

---

### 🖱 Custom Drag & Drop (NO external library)

- Click & hold task card to start dragging
- Drop task onto another status column
- Task updates UI in real time
- Smooth hover effects while dragging
- Drag ghost preview styling
- Prevent drop in invalid areas

Technology used: **Native HTML5 Drag Events**

```jsx
onDragStart;
onDragOver;
onDrop;
onDragEnd;
```
