import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export default function Header() {
  const { logout, isLoggedIn } = useContext(TaskContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="header">
      <h2>✅ Task Manager</h2>

      {isLoggedIn && (
        <nav>
          <Link to="/dashboard">Dashboard</Link>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      )}
    </header>
  );
}