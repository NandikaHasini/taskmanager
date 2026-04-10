const express = require("express");
const store = require("./taskStore");

const router = express.Router();

// GET /tasks
router.get("/", (req, res) => {
  res.json(store.getAll());
});

// POST /tasks
router.post("/", (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "title is required and must be a non-empty string" });
  }

  const task = store.create(title);
  res.status(201).json(task);
});

// PATCH /tasks/:id
router.patch("/:id", (req, res) => {
  const { completed } = req.body;

  if (typeof completed !== "boolean") {
    return res.status(400).json({ error: "completed must be a boolean" });
  }

  const task = store.updateStatus(req.params.id, completed);
  if (!task) return res.status(404).json({ error: "Task not found" });

  res.json(task);
});

// DELETE /tasks/:id
router.delete("/:id", (req, res) => {
  const deleted = store.remove(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Task not found" });

  res.status(204).send();
});

module.exports = router;
