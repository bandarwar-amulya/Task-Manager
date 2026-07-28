import DashboardStats from "../components/DashboardStats";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  return (
    <div className="container">
      <h1>Dashboard</h1>

      <DashboardStats />
      
      <TaskForm />

      <TaskList />
    </div>
  );
}