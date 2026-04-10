export function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item${task.completed ? " completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id, !task.completed)}
        aria-label={`Mark "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
      />
      <span className="task-title">{task.title}</span>
      <span className="task-date">{new Date(task.createdAt).toLocaleDateString()}</span>
      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete "${task.title}"`}
      >
        Delete
      </button>
    </li>
  );
}
