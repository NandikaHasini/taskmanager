# Task Manager

A simple full-stack Task Manager built with **Node.js/Express** (backend) and **React** (frontend).

---

## Project Structure

```
task-manager/
├── backend/
│   ├── src/
│   │   ├── index.js       # Express app entry point
│   │   ├── tasks.js       # Tasks router
│   │   └── taskStore.js   # In-memory data store
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js          # Root component, state management
    │   ├── App.css         # Styles
    │   ├── TaskForm.js     # Add task form
    │   ├── TaskItem.js     # Single task row
    │   ├── api.js          # API service layer
    │   └── index.js        # React entry point
    └── package.json
```

---

## Setup & Run

### Prerequisites
- Node.js 18+
- npm

### 1. Backend

```bash
cd backend
npm install
npm start
```

Server runs on **http://localhost:4000**

### 2. Frontend

In a separate terminal:

```bash
cd frontend
npm install
npm start
```

App runs on **http://localhost:3000**

The frontend proxies `/tasks` requests to the backend via the `"proxy"` field in `package.json`.

---

## API Endpoints

| Method | Endpoint      | Description           |
|--------|---------------|-----------------------|
| GET    | /tasks        | Return all tasks      |
| POST   | /tasks        | Create a new task     |
| PATCH  | /tasks/:id    | Update task status    |
| DELETE | /tasks/:id    | Delete a task         |

### Task object

```json
{
  "id": "uuid",
  "title": "string",
  "completed": false,
  "createdAt": "ISO 8601 string"
}
```

---

## Assumptions & Trade-offs

- **In-memory storage**: Tasks are stored in an array in process memory. Data resets on server restart. This is intentional per the assignment scope.
- **No auth**: Out of scope.
- **No database**: Not required; in-memory store keeps setup frictionless.
- **Proxy**: React's built-in `proxy` field handles CORS during development cleanly without needing env files.
- **Scope control**: Bonus features (filter, edit, persistence, tests, Docker) were skipped to stay within the 1–2 hour budget. Core requirements are fully met.
