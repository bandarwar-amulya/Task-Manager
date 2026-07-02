import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskCard from "./TaskCard";
import SearchBar from "./SearchBar";
import FilterDropdown from "./FilterDropdown";
import EmptyState from "./EmptyState";

export default function TaskList() {
  const { tasks } = useContext(TaskContext);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  let filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  if (filter !== "All") {
    filteredTasks = filteredTasks.filter(
      (task) => task.status === filter
    );
  }

  return (
    <div>

      <div className="controls">

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterDropdown
          filter={filter}
          setFilter={setFilter}
        />

      </div>

      {filteredTasks.length === 0 ? (
        <EmptyState />
      ) : (
        filteredTasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))
      )}
    </div>
  );
}