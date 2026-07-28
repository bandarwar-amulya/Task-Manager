import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import { taskSchema } from "../utils/validation";

export default function TaskForm() {
  const { addTask, tasks } = useContext(TaskContext);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = taskSchema.safeParse({
      title,
      priority,
    });

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    const duplicate = tasks.find(
      (task) =>
        task.title.toLowerCase() === title.toLowerCase()
    );

    if (duplicate) {
      setError("Task already exists");
      return;
    }

    addTask({
      id: Date.now(),
      title,
      priority,
      status: "Pending",
      createdAt: new Date().toLocaleDateString(),
    });

    setTitle("");
    setPriority("Medium");
    setError("");
  };

  return (
    <div className="task-form">

      <h2>Add Task</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter Task"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />
        

        <select
          value={priority}
          onChange={(e)=>setPriority(e.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button type="submit">
          Add Task
        </button>

      </form>

      {error && (
        <p style={{color:"red"}}>
          {error}
        </p>
      )}

    </div>
  );
}