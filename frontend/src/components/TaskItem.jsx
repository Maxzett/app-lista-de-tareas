function TaskItem({ task, onDelete, onToggle }) {

  return (

    <div className="task-item">

      <div className="task-left">

        <input
          className="check-button"
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
        />

        <div>

          <div className={task.completed ? "completed" : ""}>
            {task.title}
          </div>

          <small>{task.description}</small>

          <div className="date">
            {new Date(task.createdAt).toLocaleDateString()}
          </div>

        </div>

      </div>

      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>

    </div>

  );

}

export default TaskItem;