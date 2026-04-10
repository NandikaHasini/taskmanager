# 🚀 Task Manager - Full Stack Assessment

A production-grade, full-stack Task Manager built with **React**, **Node.js**, and **Express**. Driven by the core values of **Clarity, Correctness, and Sensible Trade-offs**, this project demonstrates a highly structured normal coding approach for building a robust small feature.

---

## 🎯 Project Status: 100% Complete

All core requirements and **all 5 optional bonus features** were successfully implemented:
- ✅ **Core CRUD Operations**: Full capability to create, view, update, and delete tasks.
- ✅ **Bonus: Task Filtering**: Real-time frontend filtering for "All", "Active", and "Completed" tasks.
- ✅ **Bonus: Inline Editing**: Users can edit existing task titles directly within the UI.
- ✅ **Bonus: Data Persistence**: Tasks are securely saved to an asynchronous, file-based storage system that survives server restarts.
- ✅ **Bonus: Automated Testing**: Implemented integration tests for the API and component tests for the UI.
- ✅ **Bonus: Dockerized Setup**: Complete `docker-compose` orchestration for frictionless deployment.

---

## 🏗️ Architecture & Trade-Offs

As requested by the assignment brief, here are the core assumptions and trade-offs made during development to balance the 1-2 hour limit with high code quality:

1. **Storage Choice (File-System vs. Database)**: 
   To respect the scope of the exercise, I bypassed a heavy database (like PostgreSQL/MongoDB) in favor of local JSON file-based storage (`fs.promises`). **Trade-off**: This prevents immediate horizontal scaling, but guarantees a zero-config setup for the reviewer while still demonstrating an understanding of asynchronous, non-blocking I/O operations.
2. **Generic PATCH Endpoint**: 
   Rather than creating separate API endpoints for "Toggle Status" and "Edit Title", I built a flexible `PATCH /tasks/:id` endpoint. It validates and accepts partial updates, which is scalable for future data model additions.
3. **CSS Frameworks vs. Vanilla CSS**: 
   I opted to use Vanilla CSS with modern standard variables and keyframe animations. **Trade-off**: While Tailwind or Material-UI might be faster to prototype, writing the CSS manually demonstrates a firm grasp of core styling fundamentals and keeps the dependency tree lightweight.
4. **State Management**:
   Instead of using Redux or Context for a simple application, state is lifted to the `App.jsx` level and passed down cleanly. Filtering logic utilizes React's `useMemo` to ensure computations remain highly performant.

---

## 🛠️ Tech Stack

**Frontend:**
- React 18 (Vite)
- Vanilla CSS (Glassmorphism & Micro-animations)
- Vitest & React Testing Library (Component Testing)

**Backend:**
- Node.js & Express.js
- File System (`fs.promises`)
- Jest & Supertest (API Integration Testing)

---

## 🐳 Quick Start (Docker)

The absolute fastest way to evaluate this project is using Docker. Ensure Docker Desktop is running.

```bash
docker-compose up --build
```
- **App URL**: [http://localhost:3000](http://localhost:3000)
- *Note: Data persistence works perfectly in Docker via a mapped folder volume (`backend/data`).*

---

## 💻 Manual Local Setup

If you prefer to run the application on your local Node environment:

### 1. Start the Backend API
```bash
cd backend
npm install
npm run dev
```
*(Server runs on http://localhost:4000)*

### 2. Start the Frontend
Open a new terminal tab:
```bash
cd frontend
npm install
npm run dev
```
*(App runs on http://localhost:3000)*

---

## 🧪 Running the Test Suites

This application is fully covered by automated testing to ensure reliability and regression protection.

**Backend API Tests** *(Tests validation, error handling, and CRUD logic)*:
```bash
cd backend
npm test
```

**Frontend UI Tests** *(Tests form behavior, rendering, and validation)*:
```bash
cd frontend
npm test
```

---

## 🌐 API Documentation

| Method   | Endpoint          | Payload Example                  | Description                           |
|----------|-------------------|----------------------------------|---------------------------------------|
| `GET`    | `/tasks`          | *None*                           | Returns an array of all tasks.        |
| `POST`   | `/tasks`          | `{ "title": "Buy groceries" }`   | Creates a new task.                   |
| `PATCH`  | `/tasks/:id`      | `{ "completed": true }`          | Updates title or completion status.   |
| `DELETE` | `/tasks/:id`      | *None*                           | Permanently removes a task.           |

---
*Developed with a strict focus on Functionality, Structure, Correctness, and sensible architectural scope.*
