const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());


let tasks = [];
let nextId = 1;


app.get("/tasks", (req, res) => {
  const { completed } = req.query;

  if (completed !== undefined) {
    
    const isCompleted = completed === "true";
    const filtered = tasks.filter((task) => task.completed === isCompleted);
    return res.json(filtered);
  }

  res.json(tasks);
});


app.get("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(task);
});


app.post("/tasks", (req, res) => {
  const { title, completed } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "title is required and must be a non-empty string" });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    completed: typeof completed === "boolean" ? completed : false,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});


app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { title, completed } = req.body;

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({ error: "title must be a non-empty string" });
    }
    tasks[taskIndex].title = title.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({ error: "completed must be a boolean" });
    }
    tasks[taskIndex].completed = completed;
  }

  res.json(tasks[taskIndex]);
});


app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const deleted = tasks.splice(taskIndex, 1)[0];
  res.json({ message: "Task deleted successfully", task: deleted });
});

// ─── Start server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  Task Manager API running at http://localhost:${PORT}`);
  console.log(`\nAvailable endpoints:`);
  console.log(`  GET    /tasks              → list all tasks`);
  console.log(`  GET    /tasks?completed=true  → filter by status`);
  console.log(`  GET    /tasks/:id          → get task by id`);
  console.log(`  POST   /tasks              → create a new task`);
  console.log(`  PUT    /tasks/:id          → update a task`);
  console.log(`  DELETE /tasks/:id          → delete a task`);
});
