
import { useEffect, useState } from "react";
import API from "../services/api";
import CreateTask from "../components/CreateTask";

import {
  LayoutDashboard,
  CheckSquare,
  Clock,
  CircleCheck,
  ListTodo,
  LogOut,
  Search,
  CalendarDays
} from "lucide-react";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedPriority, setSelectedPriority] = useState("All");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // FETCH TASKS
  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");
      setTasks(response.data.tasks);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  // CREATE TASK
  const handleTaskCreated = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  // DELETE TASK
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await API.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  // HANDLE STATUS CHANGE WITH CONFIRMATION
  const handleEditStatusChange = (newStatus) => {
    if (
      newStatus === "Completed" &&
      editingTask.status !== "Completed"
    ) {
      const confirmed = window.confirm(
        "Are you sure you have completed this task?"
      );

      if (!confirmed) {
        return;
      }
    }

    setEditingTask((prev) => ({
      ...prev,
      status: newStatus
    }));
  };

  // UPDATE TASK
  const handleEdit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.put(
        `/tasks/${editingTask._id}`,
        {
          title: editingTask.title,
          description: editingTask.description,
          status: editingTask.status,
          priority: editingTask.priority,
          dueDate: editingTask.dueDate || null
        }
      );

      setTasks((prev) =>
        prev.map((task) =>
          task._id === editingTask._id ? response.data.task : task
        )
      );

      setEditingTask(null);
      alert("Task updated successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Update failed");
    }
  };

  // SEARCH AND FILTER
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || task.status === selectedStatus;

    const matchesPriority =
      selectedPriority === "All" || task.priority === selectedPriority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // DASHBOARD STATISTICS
  const stats = [
    {
      label: "Total Tasks",
      value: tasks.length,
      icon: CheckSquare
    },
    {
      label: "To Do",
      value: tasks.filter((t) => t.status === "Todo").length,
      icon: ListTodo
    },
    {
      label: "In Progress",
      value: tasks.filter((t) => t.status === "In Progress").length,
      icon: Clock
    },
    {
      label: "Completed",
      value: tasks.filter((t) => t.status === "Completed").length,
      icon: CircleCheck
    }
  ];

  // GET DUE DATE COLOR
  const getDueDateColor = (task) => {
    if (task.status === "Completed") {
      return "#16a34a";
    }

    if (!task.dueDate) {
      return "#6366f1";
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);

    if (dueDate < today) {
      return "#dc2626";
    }

    return "#6366f1";
  };

  // FORMAT DATE FOR DATE INPUT
  const formatDateForInput = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    const year = parsedDate.getFullYear();
    const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
    const day = String(parsedDate.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  if (loading) {
    return <h2>Loading TaskFlow...</h2>;
  }

  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <h1 className="logo">
          Task<span>Flow.</span>
        </h1>

        <p className="sidebar-label">MENU</p>

        <div className="nav-item active">
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </div>

        <div className="sidebar-bottom">
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={17} />
            {" "}Logout
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOPBAR */}
        <div className="topbar">
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p className="subtitle">
              Welcome back, {user.name || "User"}! Here's your task overview.
            </p>
          </div>
        </div>

        {/* STATISTICS */}
        <div className="stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={index}>
                <Icon size={22} color="#6366f1" />
                <p>{stat.label}</p>
                <h2>{stat.value}</h2>
              </div>
            );
          })}
        </div>

        {/* CREATE TASK SECTION */}
        <div className="form-card">
          <CreateTask onTaskCreated={handleTaskCreated} />
        </div>

        {/* TASK LIST SECTION */}
        <section className="task-section">

          <h2 className="section-heading">My Tasks</h2>

          {/* SEARCH AND FILTERS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr",
              gap: "12px",
              marginBottom: "25px"
            }}
          >

            <div style={{ position: "relative" }}>
              <Search
                size={17}
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "21px",
                  color: "#858b9d"
                }}
              />

              <input
                className="form-input"
                style={{ paddingLeft: "38px" }}
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="form-input"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              className="form-input"
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>

          </div>

          {/* TASK COUNT */}
          <p
            style={{
              marginBottom: "15px",
              color: "#858b9d",
              fontSize: "13px"
            }}
          >
            Showing {filteredTasks.length} of {tasks.length} tasks
          </p>

          {/* TASK LIST */}
          {filteredTasks.length === 0 ? (
            <p>No tasks found. Try changing your search or filters.</p>
          ) : (
            filteredTasks.map((task) => (
              <div className="task-card" key={task._id}>

                {editingTask?._id === task._id ? (

                  /* EDIT TASK FORM */
                  <form onSubmit={handleEdit}>

                    <label>Task Title</label>
                    <input
                      className="form-input"
                      type="text"
                      value={editingTask.title}
                      onChange={(e) =>
                        setEditingTask({
                          ...editingTask,
                          title: e.target.value
                        })
                      }
                      required
                    />

                    <label>Description</label>
                    <textarea
                      className="form-input"
                      rows="3"
                      value={editingTask.description || ""}
                      onChange={(e) =>
                        setEditingTask({
                          ...editingTask,
                          description: e.target.value
                        })
                      }
                    />

                    <label>Status</label>
                    <select
                      className="form-input"
                      value={editingTask.status}
                      onChange={(e) =>
                        handleEditStatusChange(e.target.value)
                      }
                    >
                      <option value="Todo">Todo</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>

                    <label>Priority</label>
                    <select
                      className="form-input"
                      value={editingTask.priority}
                      onChange={(e) =>
                        setEditingTask({
                          ...editingTask,
                          priority: e.target.value
                        })
                      }
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>

                    {/* EDIT DUE DATE */}
                    <label>Due Date</label>
                    <input
                      className="form-input"
                      type="date"
                      value={formatDateForInput(editingTask.dueDate)}
                      onChange={(e) =>
                        setEditingTask({
                          ...editingTask,
                          dueDate: e.target.value || null
                        })
                      }
                    />

                    <button className="primary-btn" type="submit">
                      Save Changes
                    </button>

                    <button
                      className="secondary-btn"
                      type="button"
                      onClick={() => setEditingTask(null)}
                      style={{ marginLeft: "10px" }}
                    >
                      Cancel
                    </button>

                  </form>

                ) : (

                  /* TASK DETAILS */
                  <>
                    <h3>{task.title}</h3>

                    <p>{task.description || "No description"}</p>

                    {/* DUE DATE DISPLAY */}
                    {task.dueDate && (
                      <p
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "7px",
                          color: getDueDateColor(task),
                          marginTop: "10px",
                          fontWeight: 600
                        }}
                      >
                        <CalendarDays size={15} />

                        {task.status === "Completed"
                          ? "Completed"
                          : getDueDateColor(task) === "#dc2626"
                          ? "Overdue"
                          : "Due Date"}

                        {task.status !== "Completed" &&
                          `: ${new Date(task.dueDate).toLocaleDateString("en-IN")}`}
                      </p>
                    )}

                    {/* STATUS AND PRIORITY */}
                    <div style={{ marginTop: "12px" }}>
                      <span className="status-badge">
                        {task.status}
                      </span>

                      <span className="priority-badge">
                        {task.priority}
                      </span>
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="task-actions">

                      <button
                        className="secondary-btn"
                        onClick={() => setEditingTask({ ...task })}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(task._id)}
                      >
                        Delete
                      </button>

                    </div>
                  </>

                )}

              </div>
            ))
          )}

        </section>

      </main>
    </div>
  );
}

export default Dashboard;
