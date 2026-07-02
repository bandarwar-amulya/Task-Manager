import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export default function DashboardStats() {
  const { tasks } = useContext(TaskContext);

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  return (
    <div className="stats-container">
      <div className="stat-card">
        <h3>Total Tasks</h3>
        <p>{totalTasks}</p>
      </div>

      <div className="stat-card">
        <h3>Completed</h3>
        <p>{completedTasks}</p>
      </div>

      <div className="stat-card">
        <h3>Pending</h3>
        <p>{pendingTasks}</p>
      </div>
    </div>
  );
}
