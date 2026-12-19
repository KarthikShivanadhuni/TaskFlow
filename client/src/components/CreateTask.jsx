
import { useState } from "react";
import API from "../services/api";
import { Plus } from "lucide-react";

function CreateTask({ onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Todo");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/tasks", {
        title,
        description,
        status,
        priority,
        dueDate: dueDate || null
      });

      onTaskCreated(response.data.task);

      setTitle("");
      setDescription("");
      setStatus("Todo");
      setPriority("Medium");
      setDueDate("");

      alert("Task created successfully!");

    } catch (error) {
      alert(error.response?.data?.message || "Failed to create task");
    }
  };

  return (
    <div>
      <h2 className="section-heading">Create New Task</h2>

      <form onSubmit={handleSubmit}>

        <label>Task Title</label>
        <input
          className="form-input"
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Description</label>
        <textarea
          className="form-input"
          placeholder="Describe your task..."
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Status</label>
        <select
          className="form-input"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <label>Priority</label>
        <select
          className="form-input"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <label>Due Date</label>
        <input
          className="form-input"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button className="primary-btn" type="submit">
          <Plus size={17} />
          {" "}Create Task
        </button>

      </form>
    </div>
  );
}

export default CreateTask;
