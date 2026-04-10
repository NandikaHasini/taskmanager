# Task Manager (Refined Version)

A full-stack Task Manager built with **Node.js/Express** (backend) and **React** (frontend). This version has been enhanced with features expected of a senior-level implementation.

---

## Enhanced Features

- **Persistence**: Tasks are saved to `backend/data/tasks.json`. Data survives server restarts.
- **Task Editing**: Users can now edit existing task titles within the list.
- **Filtering**: Quick filters for "All", "Active", and "Completed" tasks.
- **Input Validation**: Titles are trimmed and limited to 100 characters to prevent database/UI abuse.
- **Confirmation Safety**: Deletion requires a browser confirmation to prevent accidental loss.
- **Accessibility**: Enhanced `aria-label` support and accessible error role (`role="alert"`).

---

## Project Structure

```
task-manager/
├── backend/
│   ├── data/
│   │   └── tasks.json     # Persistent data file
│   ├── src/
│   │   ├── index.js       # Express app entry point
│   │   ├── tasks.js       # Tasks router (with validation & editing)
│   │   └── taskStore.js   # File-based data store
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.js          # Main logic & Filtering
    │   ├── App.css         # Modernized styles
    │   ├── TaskForm.js     # Add task form
    │   ├── TaskItem.js     # Row component with Edit/Confirm
    │   ├── api.js          # API service layer (generic PATCH)
    │   └── index.js
    └── package.json
```

---

## Setup & Run

### 1. Backend

```bash
cd backend
npm install
npm start
```
Server runs on **http://localhost:4000**

### 2. Frontend

```bash
cd frontend
npm install
npm start
```
App runs on **http://localhost:3000**

---

## API Endpoints

| Method | Endpoint      | Description           |
|--------|---------------|-----------------------|
| GET    | /tasks        | Return all tasks      |
| POST   | /tasks        | Create new task       |
| PATCH  | /tasks/:id    | Update status or title|
| DELETE | /tasks/:id    | Delete a task         |

---

## Implementation Decisions

1. **Persistence**: Used `fs` sync methods for the store. While async `fs` is preferred for high-concurrency Node apps, sync is acceptable and robust for this single-user assignment scope.
2. **Generic Patch**: The backend `PATCH` endpoint now accepts a partial task object (`{ completed, title }`), making it flexible for future expansions.
3. **UI/UX Refinements**: Added a "Click to dismiss" feature on error messages and hover states for all interactive elements.
