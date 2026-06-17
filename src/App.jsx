import React, { useState } from "react";

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  // Create
  const addTask = () => {
    if (!text.trim()) return;

    if (editId) {
      // Update
      setTasks(
        tasks.map((task) =>
          task.id === editId ? { ...task, title: text } : task
        )
      );
      setEditId(null);
    } else {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          title: text,
        },
      ]);
    }

    setText("");
  };

  // Delete
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Edit
  const editTask = (task) => {
    setText(task.title);
    setEditId(task.id);
  };

  return (
    <div style={{ width: "400px", margin: "20px auto" }}>
      <h2>CRUD To-Do List</h2>

      <input
        type="text"
        placeholder="Enter task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addTask}>{editId ? "Update" : "Add"}</button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title}

            <button
              onClick={() => editTask(task)}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>

            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: "5px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
