import { useState } from "react";

export function TaskForm({ onAdd, disabled }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Task title cannot be empty.");
      return;
    }
    setError("");
    onAdd(title.trim());
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="New task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={disabled}
        aria-label="Task title"
        maxLength="100"
      />
      <button type="submit" disabled={disabled}>
        Add
      </button>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
