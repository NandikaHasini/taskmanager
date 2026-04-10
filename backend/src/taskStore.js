const { randomUUID } = require("crypto");
const fs = require("fs");
const path = require("path");

/**
 * TaskStore handles persistent storage for the Taskly application.
 * Using a class ensures predictable state management and easier testing.
 */
class TaskStore {
  constructor() {
    this.dataPath = path.join(__dirname, "../data/tasks.json");
    this._initializeStorage();
  }

  _initializeStorage() {
    const dir = path.dirname(this.dataPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(this.dataPath)) {
      this._save([]);
    }
  }

  _load() {
    try {
      const data = fs.readFileSync(this.dataPath, "utf-8");
      return JSON.parse(data);
    } catch (err) {
      console.error("[TaskStore] Read Error:", err.message);
      return [];
    }
  }

  _save(tasks) {
    try {
      fs.writeFileSync(this.dataPath, JSON.stringify(tasks, null, 2));
    } catch (err) {
      console.error("[TaskStore] Write Error:", err.message);
    }
  }

  getAll() {
    return this._load();
  }

  getById(id) {
    return this._load().find((t) => t.id === id);
  }

  create(title) {
    const tasks = this._load();
    const task = {
      id: randomUUID(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    tasks.unshift(task); // Add to beginning (Newest First)
    this._save(tasks);
    return task;
  }

  update(id, updates) {
    const tasks = this._load();
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return null;

    // Use spread for clean, non-deprecated object merging
    tasks[index] = { ...tasks[index], ...updates };
    this._save(tasks);
    return tasks[index];
  }

  remove(id) {
    const tasks = this._load();
    const filtered = tasks.filter((t) => t.id !== id);
    if (filtered.length === tasks.length) return false;
    this._save(filtered);
    return true;
  }
}

// Singleton instance for the application
module.exports = new TaskStore();
