import "../CssFolder/FilterTask.css";

function FilterTask({
  totalTasks,
  pendingTasks,
  completedTasks,
  statusFilter,
  setStatusFilter,
  dateFilter,
  setDateFilter,
  progressPercentage,
  allTasksCompleted
}) {
  return (
    <div className="filter-task-wrapper">

      <div className="filter-buttons">
        <button
          className={`filter-btn ${statusFilter === "All" ? "active" : ""
            }`}
          onClick={() => setStatusFilter("All")}
        >
          All
        </button>
        <button
          className={`filter-btn ${statusFilter === "Pending" ? "active" : ""
            }`}
          onClick={() => setStatusFilter("Pending")}
        >
          Pending
        </button>
        <button
          className={`filter-btn ${statusFilter === "Completed" ? "active" : ""
            }`}
          onClick={() => setStatusFilter("Completed")}
        >
          Completed
        </button>
      </div>

      <div className="stats-card">

        <select
          className="date-filter-dropdown"
          value={dateFilter}
          onChange={(e) =>
            setDateFilter(e.target.value)
          }
        >
          <option value="All">
            📅 All Dates
          </option>

          <option value="Today">
            Today
          </option>

          <option value="Upcoming">
            Upcoming
          </option>

          <option value="Overdue">
            Overdue
          </option>

        </select>

        <div className="stat-item">
          📋 Total: {totalTasks}
        </div>

        <div className="stat-item">
          ⏳ Pending: {pendingTasks}
        </div>

        <div className="stat-item">
          ✅ Done: {completedTasks}
        </div>

        <div className="progress-section">

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: `${progressPercentage}%`
              }}
            >
              {progressPercentage > 10 && `${progressPercentage}%`}
            </div>

          </div>

        </div>
        {allTasksCompleted && (

          <div className="celebration-banner">

            🎉 All tasks completed!

            <span>
              Great job today 🌸
            </span>

          </div>

        )}

      </div>

    </div>
  );
}

export default FilterTask;