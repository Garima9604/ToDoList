import { useState, useEffect } from "react";
import axios from "axios";

import "./components/CssFolder/App.css";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import AddTaskModal from "./components/taskModal/AddTaskModal";
import TaskList from "./components/task/TaskList";
import FilterTask from "./components/task/FilterTask";
import EditTaskModal from "./components/taskModal/EditTaskModal";
import DeleteTaskModal from "./components/taskModal/DeleteTaskModal";
import ProfileModal from "./components/profile/ProfileModal"

function App() {

  const [showModal, setShowModal] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("All");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  const fetchTasks = async () => {
    try {

      // const response = await axios.get(
      //   "http://localhost:5000/api/tasks"
      // );

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks(response.data);

    } catch (error) {

      console.error(error);

    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.filter(
    (task) => !task.completed
  ).length;
  const progressPercentage =
    totalTasks === 0
      ? 0
      : Math.round(
        (completedTasks / totalTasks) * 100
      );

  const allTasksCompleted =
    totalTasks > 0 &&
    completedTasks === totalTasks;

  const filteredTasks = tasks.filter((task) => {

    let statusMatch = true;
    let categoryMatch = true;
    let searchMatch = true;
    let dateMatch = true;

    if (statusFilter === "Pending") {
      statusMatch = !task.completed;
    }

    if (statusFilter === "Completed") {
      statusMatch = task.completed;
    }

    if (categoryFilter === "Work") {
      categoryMatch = task.category === "Work";
    }

    if (categoryFilter === "Personal") {
      categoryMatch = task.category === "Personal";
    }

    if (categoryFilter === "Study") {
      categoryMatch = task.category === "Study";
    }

    if (categoryFilter === "Important") {
      categoryMatch = task.important === true;
    }

    searchMatch =
      task.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (
      dateFilter !== "All" &&
      !task.dueDate
    ) {
      dateMatch = false;
    }

    if (task.dueDate) {

      const taskDate = new Date(task.dueDate);

      taskDate.setHours(0, 0, 0, 0);

      if (dateFilter === "Today") {
        dateMatch =
          taskDate.getTime() === today.getTime();
      }

      if (dateFilter === "Upcoming") {
        dateMatch = taskDate > today;
      }

      if (dateFilter === "Overdue") {
        dateMatch =
          taskDate < today &&
          !task.completed;
      }

    }

    return statusMatch && categoryMatch && searchMatch && dateMatch;

  });

  return (
    <div className="app">

      <Sidebar
        setShowModal={setShowModal}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter} />

      <main className="content">
        <Header
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          setShowProfile={setShowProfile}
          pendingTasks={pendingTasks}
        />

        <FilterTask
          totalTasks={totalTasks}
          pendingTasks={pendingTasks}
          completedTasks={completedTasks}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
          progressPercentage={progressPercentage}
          allTasksCompleted={allTasksCompleted}
        />

        <TaskList
          tasks={filteredTasks}
          fetchTasks={fetchTasks}
          setShowEditModal={setShowEditModal}
          setSelectedTask={setSelectedTask}
          setShowDeleteModal={setShowDeleteModal}
          setTaskToDelete={setTaskToDelete}
        />
      </main>

      <AddTaskModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        fetchTasks={fetchTasks}
      />
      <EditTaskModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedTask(null);
        }}
        task={selectedTask}
        fetchTasks={fetchTasks}
      />

      <DeleteTaskModal
        isOpen={showDeleteModal}
        task={taskToDelete}
        fetchTasks={fetchTasks}
        onClose={() => {
          setShowDeleteModal(false);
          setTaskToDelete(null);
        }}
      />
      <ProfileModal
        isOpen={showProfile}
        onClose={() =>
          setShowProfile(false)
        }
      />

    </div>
  );
}

export default App;