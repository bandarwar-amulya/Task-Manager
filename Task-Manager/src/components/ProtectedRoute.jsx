import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const { isLoggedIn } = useContext(TaskContext);

  return isLoggedIn ? children : <Navigate to="/login" />;
}