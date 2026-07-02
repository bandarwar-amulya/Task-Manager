import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export default function TaskCard({ task }) {
  const { deleteTask, toggleStatus } = useContext(TaskContext);

  return (
    <div className="task-card">
      <h3>{task.title}</h3>

      <p>
        <strong>Priority:</strong> {task.priority}
      </p>

      <p>
        <strong>Status:</strong> {task.status}
      </p>

      <p>
        <strong>Date:</strong> {task.createdAt}
      </p>

      <div className="btn-group">
        <button onClick={() => toggleStatus(task.id)}>
          {task.status === "Completed"
            ? "Mark Pending"
            : "Mark Complete"}
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}