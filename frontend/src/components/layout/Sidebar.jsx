import "../CssFolder/SideBar.css"
function Sidebar({ setShowModal, categoryFilter, setCategoryFilter }) {
    return (
        <aside className="sidebar">

            <div className="logo-section">

                <h1 className="logo-title">
                    BloomTasks 🌸
                </h1>

                <p className="logo-subtitle">
                    Organize. Achieve. Bloom.
                </p>

            </div>

            <button
                className="add-task-btn"
                onClick={() => setShowModal(true)}
            >
                + Add Task
            </button>

            <div className="menu">

                <div className={`menu-item ${categoryFilter === "All" ? "active" : ""}`}
                    onClick={() => setCategoryFilter("All")}>
                    📋 All Tasks
                </div>

                <div className={`menu-item ${categoryFilter === "Work" ? "active" : ""}`}
                    onClick={() => setCategoryFilter("Work")}>
                    💼 Work
                </div>

                <div className={`menu-item ${categoryFilter === "Important" ? "active" : ""}`}
                    onClick={() => setCategoryFilter("Important")}>
                    ⭐ Important
                </div>

                <div className={`menu-item ${categoryFilter === "Personal" ? "active" : ""}`}
                    onClick={() => setCategoryFilter("Personal")}>
                    🏠 Personal
                </div>

                <div className={`menu-item ${categoryFilter === "Study" ? "active" : ""}`}
                    onClick={() => setCategoryFilter("Study")}>
                    📚 Study
                </div>

            </div>

            <div className="quote-card">

                <p>
                    "Small steps every day lead to big changes."
                </p>

                <span>❤️</span>

            </div>

        </aside>
    );
}

export default Sidebar;