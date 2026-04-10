const { randomUUID } = require("crypto");
const fs = require("fs").promises;
const path = require("path");

class TaskStore {
  constructor() {
    this.dataPath = path.join(__dirname, "../data/tasks.json");
    this._initPromise = this._initializeStorage();
  }

  async _initializeStorage() {
    const dir = path.dirname(this.dataPath);
    try {
      await fs.mkdir(dir, { recursive: true });
      try {
        await fs.access(this.dataPath);
      } catch {
        await this._save([]);
      }
    } catch (err) {
      console.error("[TaskStore] Init Error:", err.message);
    }
  }

  async _load() {
    await this._initPromise;
    try {
      const data = await fs.readFile(this.dataPath, "utf-8");
      return JSON.parse(data);
    } catch (err) {
      console.error("[TaskStore] Read Error:", err.message);
      return [];
    }
  }

  async _save(tasks) {
    try {
      await fs.writeFile(this.dataPath, JSON.stringify(tasks, null, 2));
    } catch (err) {
      console.error("[TaskStore] Write Error:", err.message);
    }
  }

  async getAll() {
    return await this._load();
  }

  async create(title) {
    const tasks = await this._load();
    const task = {
      id: randomUUID(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    tasks.unshift(task);
    await this._save(tasks);
    return task;
  }

  async update(id, updates) {
    const tasks = await this._load();
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return null;

    tasks[index] = { ...tasks[index], ...updates };
    await this._save(tasks);
    return tasks[index];
  }

  async remove(id) {
    const tasks = await this._load();
    const filtered = tasks.filter((t) => t.id !== id);
    if (filtered.length === tasks.length) return false;
    await this._save(filtered);
    return true;
  }
}

module.exports = new TaskStore();
