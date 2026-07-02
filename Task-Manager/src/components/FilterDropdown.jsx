export default function FilterDropdown({ filter, setFilter }) {
  return (
    <select
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
      className="filter-select"
    >
      <option value="All">All Tasks</option>
      <option value="Completed">Completed Tasks</option>
      <option value="Pending">Pending Tasks</option>
    </select>
  );
}