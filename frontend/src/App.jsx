import { useEffect, useState, useMemo } from "react";
import { api } from "./api";
import { TaskForm } from "./TaskForm";
import { TaskItem } from "./TaskItem";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    api
      .getTasks()
      .then(setTasks)
      .catch(() => setError("Failed to synchronize with server. Please check your connection."))
      .finally(() => setLoading(false));
  }, []);

  async function handleAdd(title) {
    try {
      const task = await api.createTask(title);
      setTasks((prev) => [task, ...prev]);
    } catch (err) {
      setError(err.message || "Failed to create task.");
    }
  }

  async function handleUpdate(id, updates) {
    try {
      const updated = await api.updateTask(id, updates);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err.message || "Failed to update task.");
    }
  }

  async function handleDelete(id) {
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete task.");
    }
  }

  const processedTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesFilter =
          filter === "all" ||
          (filter === "completed" && task.completed) ||
          (filter === "active" && !task.completed);
        const matchesSearch = task.title
          .toLowerCase()
          .includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [tasks, filter, search]);

  const stats = useMemo(() => ({
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length
  }), [tasks]);

  return (
    <div className="app">
      <header>
        <h1>Taskly</h1>
        <p>Your day, organized exactly.</p>
      </header>

      <div className="main-card">
        <TaskForm onAdd={handleAdd} disabled={loading} />

        {error && (
          <div className="error-toast" onClick={() => setError("")}>
            <span>{error}</span>
            <small>Tap to dismiss</small>
          </div>
        )}

        <div className="controls">
          <div className="search-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="Filter by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="clear-search" onClick={() => setSearch("")}>✕</button>
            )}
          </div>
          
          <div className="filter-bar">
            {[
              { id: "all", label: "All", count: stats.total },
              { id: "active", label: "Active", count: stats.active },
              { id: "completed", label: "Done", count: stats.completed }
            ].map((f) => (
              <button
                key={f.id}
                className={filter === f.id ? "active" : ""}
                onClick={() => setFilter(f.id)}
              >
                {f.label} <span>{f.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Syncing Tasks...</p>
        </div>
      ) : processedTasks.length === 0 ? (
        <div className="status-msg">
          <div className="empty-icon">{search ? "🔍" : "✨"}</div>
          <p>{search ? "No matches found for your search." : "Ready for a new task?"}</p>
        </div>
      ) : (
        <ul className="task-list">
          {processedTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
      
      <footer className="app-footer">
        <p>Taskly v1.0 • Built for Performance</p>
      </footer>
    </div>
  );
}
