import "../CssFolder/EditTaskModal.css";
import { useState, useEffect } from "react";
import axios from "axios";

function EditTaskModal({
    isOpen,
    onClose,
    task,
    fetchTasks
}) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Personal");
    const [priority, setPriority] = useState("Low");
    const [dueDate, setDueDate] = useState("");

    useEffect(() => {

        if (task) {

            setTitle(task.title || "");
            setDescription(task.description || "");
            setCategory(task.category || "Personal");
            setPriority(task.priority || "Low");

            setDueDate(
                task.dueDate
                    ? task.dueDate.split("T")[0]
                    : ""
            );
        }

    }, [task]);

    const handleUpdateTask = async () => {

        try {

            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:5000/api/tasks/${task._id}`,
                {
                    title,
                    description,
                    category,
                    priority,
                    dueDate,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            await fetchTasks();

            onClose();

        } catch (error) {

            console.error(error);

        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">

            <div className="edit-modal">

                <button
                    className="close-btn"
                    onClick={onClose}
                >
                    ✕
                </button>

                <h2>Edit Task</h2>

                <div className="form-group">

                    <label>Task Title</label>

                    <input
                        type="text"
                        value={title}
                        onChange={(e) =>
                            setTitle(e.target.value)
                        }
                    />

                </div>

                <div className="form-group">

                    <label>Description</label>

                    <textarea
                        rows="4"
                        value={description}
                        onChange={(e) =>
                            setDescription(e.target.value)
                        }
                    />

                </div>

                <div className="row">

                    <div className="form-group">

                        <label>Category</label>

                        <select
                            value={category}
                            onChange={(e) =>
                                setCategory(e.target.value)
                            }
                        >
                            <option>Work</option>
                            <option>Personal</option>
                            <option>Study</option>
                        </select>

                    </div>

                    <div className="form-group">

                        <label>Due Date</label>

                        <input
                            type="date"
                            value={dueDate}
                            onChange={(e) =>
                                setDueDate(e.target.value)
                            }
                        />

                    </div>

                </div>

                <div className="priority-section">

                    <label>Priority</label>

                    <div className="priority-buttons">

                        <button
                            className={`low ${priority === "Low"
                                ? "active-priority"
                                : ""
                                }`}
                            onClick={() =>
                                setPriority("Low")
                            }
                        >
                            Low
                        </button>

                        <button
                            className={`medium ${priority === "Medium"
                                ? "active-priority"
                                : ""
                                }`}
                            onClick={() =>
                                setPriority("Medium")
                            }
                        >
                            Medium
                        </button>

                        <button
                            className={`high ${priority === "High"
                                ? "active-priority"
                                : ""
                                }`}
                            onClick={() =>
                                setPriority("High")
                            }
                        >
                            High
                        </button>

                    </div>

                </div>

                <div className="modal-actions">

                    <button
                        className="cancel-btn"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className="add-btn"
                        onClick={handleUpdateTask}
                    >
                        Update Task
                    </button>

                </div>

            </div>

        </div>
    );
}

export default EditTaskModal;