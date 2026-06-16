import { useState } from "react";
import "../CssFolder/Task.css";
import axios from "axios";
function TaskCard({
    id,
    title,
    description,
    category,
    dueDate,
    priority,
    completed,
    important,
    fetchTasks,
    task,
    setShowEditModal,
    setSelectedTask,
    setShowDeleteModal,
    setTaskToDelete,
}) {

    const [showDescription, setShowDescription] = useState(false);

    // const handleDelete = async () => {
    //     try {

    //         await axios.delete(
    //             `http://localhost:5000/api/tasks/${id}`
    //         );

    //         await fetchTasks();

    //     } catch (error) {

    //         console.error(error);

    //     }
    // };

    const handleToggleComplete = async () => {

        try {

            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:5000/api/tasks/${id}`,
                {
                    completed: !completed,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            await fetchTasks();

        } catch (error) {

            console.error(error);

        }

    };
    const handleToggleImportant = async () => {

        try {

            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:5000/api/tasks/${id}`,
                {
                    important: !important,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            await fetchTasks();

        } catch (error) {

            console.error(error);

        }

    };

    const formattedDate = dueDate
        ? new Date(dueDate).toLocaleDateString(
            "en-GB",
            {
                day: "numeric",
                month: "short",
                year: "numeric",
            }
        )
        : "No Date";

    const isOverdue =
        dueDate &&
        !completed &&
        new Date(dueDate) < new Date();

    return (
        <div className={`task-card ${completed ? "completed-task" : ""} ${isOverdue ? "overdue-task" : ""}`}>

            <div className="task-left">

                <button className="complete-btn" onClick={handleToggleComplete}>
                    {completed ? "✅" : "☐"}
                </button>
                <div className="task-content">

                    <h3
                        className="task-title"
                        onClick={() =>
                            setShowDescription(!showDescription)
                        }
                    >
                        {showDescription ? "▼" : "▶"} {title}
                    </h3>

                    {showDescription && description && (

                        <p className="task-description">
                            {description}
                        </p>

                    )}
                </div>

            </div>

            <div className="task-right">

                <span className={`category-tag ${category.toLowerCase()}`}>
                    {category}
                </span>

                <span className={`priority-tag ${priority.toLowerCase()}`}>
                    {priority}
                </span>

                <span
                    className={`task-date ${isOverdue ? "overdue-date" : ""
                        }`}
                >
                    {formattedDate}
                </span>

                {isOverdue && (
                    <span className="overdue-badge">
                        ⚠️ Overdue
                    </span>
                )}

                <button
                    className="edit-btn"
                    onClick={() => {

                        setSelectedTask(task);

                        setShowEditModal(true);

                    }}
                >
                    ✏️
                </button>

                <button className="star-btn" onClick={handleToggleImportant}>
                    {important ? "⭐" : "☆"}
                </button>

                <button
                    className="delete-btn"
                    onClick={() => {
                        setTaskToDelete(task);
                        setShowDeleteModal(true);
                    }}
                >
                    🗑️
                </button>

            </div>

        </div>
    );
}

export default TaskCard;