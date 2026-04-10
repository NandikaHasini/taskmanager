require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const tasksRouter = require("./tasks");

const app = express();
const PORT = process.env.PORT || 4000;

// Logging
app.use(morgan("dev"));

// Security & Parsing
app.use(cors());
app.use(express.json());

// Routes
app.use("/tasks", tasksRouter);

// Base route for health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Task Manager API is running" });
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

// Generic error handler
app.use((err, req, res, next) => {
  console.error(`[Error] ${err.stack}`);
  const status = err.status || 500;
  res.status(status).json({
    error: status === 500 ? "Internal server error" : err.message,
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\x1b[36m%s\x1b[0m`, `🚀 Server ready at http://localhost:${PORT}`);
  });
}

module.exports = app;
