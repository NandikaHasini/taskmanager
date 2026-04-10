import { useState, useEffect } from "react";

export function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  // Sync internal state with prop if external change happens
  useEffect(() => {
    setNewTitle(task.title);
  }, [task.title]);

  function handleSave() {
    if (!newTitle.trim()) {
      handleCancel();
      return;
    }
    if (newTitle.trim() === task.title) {
      setIsEditing(false);
      return;
    }
    onUpdate(task.id, { title: newTitle.trim() });
    setIsEditing(false);
  }

  function handleCancel() {
    setNewTitle(task.title);
    setIsEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  }

  const dateStr = new Date(task.createdAt).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });

  return (
    <li className={`task-item ${task.completed ? "completed" : ""} ${isConfirmingDelete ? "danger-zone shake" : ""}`}>
      <div className="checkbox-wrapper">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onUpdate(task.id, { completed: !task.completed })}
          title={task.completed ? "Mark as active" : "Mark as complete"}
        />
      </div>

      {isEditing ? (
        <div className="edit-container">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="edit-input"
            autoFocus
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            placeholder="Edit task..."
            maxLength="100"
          />
          <div className="task-actions">
            <button 
              onMouseDown={(e) => e.preventDefault()} 
              onClick={handleSave} 
              className="icon-btn success" 
              title="Save (Enter)"
            >
              ✓
            </button>
            <button 
              onMouseDown={(e) => e.preventDefault()} 
              onClick={handleCancel} 
              className="icon-btn" 
              title="Cancel (Esc)"
            >
              ✕
            </button>
          </div>
        </div>
      ) : isConfirmingDelete ? (
        <div className="edit-container">
          <span className="confirm-text">Delete "{task.title}"?</span>
          <div className="task-actions">
            <button onClick={() => onDelete(task.id)} className="icon-btn delete" title="Yes, delete it">
              🗑️
            </button>
            <button onClick={() => setIsConfirmingDelete(false)} className="icon-btn" title="No, keep it">
              ✕
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="task-content" onClick={() => setIsEditing(true)}>
            <span className="task-title">
              {task.title}
            </span>
            <span className="task-meta">Added on {dateStr}</span>
          </div>
          
          <div className="task-actions">
            <button 
              onClick={() => setIsEditing(true)} 
              className="icon-btn"
              title="Edit Title"
            >
              ✎
            </button>
            
            <button
              className="icon-btn delete"
              onClick={() => setIsConfirmingDelete(true)}
              title="Delete Task"
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </li>
  );
}
