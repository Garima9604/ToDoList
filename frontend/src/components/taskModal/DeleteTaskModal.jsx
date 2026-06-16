import "../CssFolder/DeleteTaskModal.css";
import axios from "axios";

function DeleteTaskModal({
    isOpen,
    onClose,
    task,
    fetchTasks,
}) {

    if (!isOpen || !task) return null;

    const handleDelete = async () => {

        try {

            const token = localStorage.getItem("token");

            await axios.delete(
                `http://localhost:5000/api/tasks/${task._id}`,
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

    return (

        <div className="modal-overlay">

            <div className="delete-modal">

                <h2>Delete Task?</h2>

                <p>
                    Are you sure you want to delete
                    <strong> "{task.title}" </strong> ?
                </p>

                <div className="delete-actions">

                    <button
                        className="cancel-btn"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className="delete-confirm-btn"
                        onClick={handleDelete}
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>

    );
}

export default DeleteTaskModal;