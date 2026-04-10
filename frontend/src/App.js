import { useEffect, useState } from "react";
import { api } from "./api";
import { TaskForm } from "./TaskForm";
import { TaskItem } from "./TaskItem";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getTasks()
      .then(setTasks)
      .catch(() => setError("Failed to load tasks."))
      .finally(() => setLoading(false));
  }, []);

  async function handleAdd(title) {
    try {
      const task = await api.createTask(title);
      setTasks((prev) => [task, ...prev]);
    } catch {
      setError("Failed to create task.");
    }
  }

  async function handleToggle(id, completed) {
    try {
      const updated = await api.updateTask(id, completed);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch {
      setError("Failed to update task.");
    }
  }

  async function handleDelete(id) {
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setError("Failed to delete task.");
    }
  }

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <TaskForm onAdd={handleAdd} disabled={loading} />

      {error && (
        <p className="global-error" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="status">Loading tasks…</p>
      ) : tasks.length === 0 ? (
        <p className="status">No tasks yet. Add one above.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
