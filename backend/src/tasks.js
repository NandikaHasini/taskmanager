const express = require("express");
const store = require("./taskStore");

const router = express.Router();

const MAX_TITLE_LENGTH = 100;

// GET /tasks
router.get("/", async (req, res, next) => {
  try {
    const tasks = await store.getAll();
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

// POST /tasks
router.post("/", async (req, res, next) => {
  try {
    const { title } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ error: "title is required and must be a non-empty string" });
    }

    if (title.length > MAX_TITLE_LENGTH) {
      return res.status(400).json({ error: `title exceeds maximum length of ${MAX_TITLE_LENGTH} characters` });
    }

    const task = await store.create(title);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

// PATCH /tasks/:id
router.patch("/:id", async (req, res, next) => {
  try {
    const { completed, title } = req.body;
    const updates = {};

    if (completed !== undefined) {
      if (typeof completed !== "boolean") {
        return res.status(400).json({ error: "completed must be a boolean" });
      }
      updates.completed = completed;
    }

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({ error: "title must be a non-empty string" });
      }
      if (title.length > MAX_TITLE_LENGTH) {
        return res.status(400).json({ error: `title exceeds maximum length of ${MAX_TITLE_LENGTH} characters` });
      }
      updates.title = title.trim();
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No valid updates provided" });
    }

    const task = await store.update(req.params.id, updates);
    if (!task) return res.status(404).json({ error: "Task not found" });

    res.json(task);
  } catch (err) {
    next(err);
  }
});

// DELETE /tasks/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const deleted = await store.remove(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Task not found" });

    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;

