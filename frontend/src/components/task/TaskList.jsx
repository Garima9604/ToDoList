import TaskCard from "./TaskCard";
import "../CssFolder/Task.css";

function TaskList({ tasks, fetchTasks, setShowEditModal,
    setSelectedTask, setShowDeleteModal,
    setTaskToDelete }) {

    return (
        <div className="task-list">

            {tasks.length === 0 ? (

                <div className="empty-state">

                    <h3>
                        🌸 No tasks found
                    </h3>

                    <p>
                        Try changing filters or create a new task.
                    </p>

                </div>

            ) : (

                tasks.map((task) => (

                    <TaskCard
                        key={task._id}
                        id={task._id}
                        title={task.title}
                        description={task.description}
                        category={task.category}
                        dueDate={task.dueDate}
                        priority={task.priority}
                        completed={task.completed}
                        important={task.important}
                        fetchTasks={fetchTasks}
                        task={task}
                        setShowEditModal={setShowEditModal}
                        setSelectedTask={setSelectedTask}
                        setShowDeleteModal={setShowDeleteModal}
                        setTaskToDelete={setTaskToDelete}
                    />

                ))

            )}

        </div>
    );
}

export default TaskList;