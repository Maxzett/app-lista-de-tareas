import { useEffect, useState } from "react";
import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";

function TaskList() {
  const [tasks, setTasks] = useState([]);

  const pendingTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  const API_URL = "http://localhost:3000/api/tasks";

  /* ---------- GET TASKS ---------- */

  const fetchTasks = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();

    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  /* ---------- CREATE TASK ---------- */

  const addTask = async (title, description) => {
    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        description,
      })
    });

    fetchTasks();
  };

  /* ---------- DELETE TASK ---------- */

  const deleteTask = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    fetchTasks();
  };

  /* ---------- TOGGLE COMPLETE ---------- */

  const toggleTask = async (task) => {
    await fetch(`${API_URL}/${task.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        completed: !task.completed,
      }),
    });

    fetchTasks();
  };

  return (

  <div>

    <h1>Task Manager</h1>

    <TaskForm onAdd={addTask} />

    <div className="task-columns">

      {/* PENDING TASKS */}

      <div className="task-column">

        <h2>Pending</h2>
        {pendingTasks.length === 0 && <p>No pending tasks</p>}

        {pendingTasks.map(task => (

          <TaskItem
            key={task.id}
            task={task}
            onDelete={deleteTask}
            onToggle={toggleTask}
          />

        ))}

      </div>

      {/* COMPLETED TASKS */}

      <div className="task-column">

        <h2>Completed</h2>
        
        {completedTasks.length === 0 && <p>No completed tasks</p>}

        {completedTasks.map(task => (

          <TaskItem
            key={task.id}
            task={task}
            onDelete={deleteTask}
            onToggle={toggleTask}
          />

        ))}

      </div>

    </div>

  </div>

);
}

export default TaskList;
