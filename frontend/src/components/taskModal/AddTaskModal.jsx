import "../CssFolder/AddTaskModal.css";
import { useState } from "react";
import axios from "axios";

function AddTaskModal({ isOpen, onClose, fetchTasks }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Personal");
    const [priority, setPriority] = useState("Low");
    const [dueDate, setDueDate] = useState("");

    const handleAddTask = async () => {
        try {

            const token = localStorage.getItem("token");

            const response = await axios.post(
                "http://localhost:5000/api/tasks",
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

            console.log(response.data);

            await fetchTasks();


            setTitle("");
            setDescription("");
            setCategory("Personal");
            setPriority("Low");
            setDueDate("");

            onClose();

        } catch (error) {

            console.error(error);

        }
    };

    if (!isOpen) return null;
    return (
        <div className="modal-overlay">
            <div className="addtask-modal">

                <button className="close-btn" onClick={onClose}>
                    ✕
                </button>

                <h2>Add New Task</h2>

                <div className="form-group">
                    <label>Task Title</label>
                    <input
                        type="text"
                        placeholder="What needs to be done?"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Description (optional)</label>
                    <textarea
                        rows="4"
                        placeholder="Add more details..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                </div>

                <div className="row">
                    <div className="form-group">
                        <label>Category</label>

                        <select value={category} onChange={(e) => setCategory(e.target.value)}>
                            <option>Work</option>
                            <option>Personal</option>
                            <option>Study</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Due Date</label>
                        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                    </div>
                </div>

                <div className="priority-section">
                    <label>Priority</label>

                    <div className="priority-buttons">

                        <button
                            type="button"
                            className={`low ${priority === "Low" ? "active-priority" : ""}`}
                            onClick={() => setPriority("Low")}
                        >
                            Low
                        </button>

                        <button
                            type="button"
                            className={`medium ${priority === "Medium" ? "active-priority" : ""}`}
                            onClick={() => setPriority("Medium")}
                        >
                            Medium
                        </button>

                        <button
                            type="button"
                            className={`high ${priority === "High" ? "active-priority" : ""}`}
                            onClick={() => setPriority("High")}
                        >
                            High
                        </button>

                    </div>
                </div>

                <div className="modal-actions">
                    <button className="cancel-btn" onClick={onClose}>
                        Cancel
                    </button>

                    <button className="add-btn" onClick={handleAddTask}>
                        Add Task
                    </button>

                </div>

            </div>
        </div>
    );
}

export default AddTaskModal;