const express = require("express");
const cors = require("cors");

const app = express();

require("dotenv").config();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// In-memory task storage
let tasks = [];

/* ---------------- GET TASKS ---------------- */

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

/* ---------------- CREATE TASK ---------------- */

app.post("/api/tasks", (req, res) => {

  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTask = {
    id: Date.now().toString(),
    title,
    description: description || "",
    completed: false,
    createdAt: new Date()
  };

  tasks.push(newTask);

  res.status(201).json(newTask);

});

/* ---------------- UPDATE TASK ---------------- */

app.put("/api/tasks/:id", (req, res) => {

  const { id } = req.params;

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...req.body
  };

  res.json(tasks[taskIndex]);

}); 

/* ---------------- DELETE TASK ---------------- */

app.delete("/api/tasks/:id", (req, res) => {

  const { id } = req.params;

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks.splice(taskIndex, 1);

  res.json({ message: "Task deleted" });

});

/* ---------------- START SERVER ---------------- */

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});