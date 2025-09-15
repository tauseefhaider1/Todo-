import React, { useState, useEffect } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [desc, setDesc] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");

  // load from localStorage when app open
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) {
      setTodos(saved);
    }
  }, []);

  // save in localStorage when todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // add or update task
  const handleAdd = () => {
    if (!task.trim()) return;

    if (editId) {
      setTodos(
        todos.map((t) =>
          t.id === editId ? { ...t, task, desc } : t
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        { id: Date.now(), task, desc, completed: false },
      ]);
    }

    setTask("");
    setDesc("");
  };

  // delete one task
  const handleDelete = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // delete all
  const handleDeleteAll = () => {
    setTodos([]);
  };

  // edit task
  const handleEdit = (id) => {
    const item = todos.find((t) => t.id === id);
    setTask(item.task);
    setDesc(item.desc);
    setEditId(id);
  };

  // checkbox complete toggle
  const handleToggle = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // filter work
  const filteredTodos = todos.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true; // all
  });

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-3">My Todo App</h1>

      <div className="flex flex-col gap-2 mb-3">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Write Task"
          className="border px-2 py-1 rounded"
        />
        <input
          type="text"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Write Description"
          className="border px-2 py-1 rounded"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          {editId ? "Update Task" : "Add Task"}
        </button>
      </div>

      {/* filter buttons */}
      <div className="flex gap-2 mb-3">
        <button onClick={() => setFilter("all")} className="px-3 py-1 bg-gray-300 rounded">All</button>
        <button onClick={() => setFilter("completed")} className="px-3 py-1 bg-gray-300 rounded">Completed</button>
        <button onClick={() => setFilter("pending")} className="px-3 py-1 bg-gray-300 rounded">Pending</button>
      </div>

      {/* task list */}
      <ul>
        {filteredTodos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center p-2 mb-2 bg-gray-100 rounded"
          >
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggle(todo.id)}
              />
              <div>
                <span
                  className={
                    todo.completed
                      ? "line-through text-gray-400 font-semibold"
                      : "font-semibold"
                  }
                >
                  {todo.task}
                </span>
                <p className="text-sm text-gray-600">{todo.desc}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(todo.id)}
                className="bg-yellow-500 text-white px-2 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(todo.id)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {todos.length > 0 && (
        <button
          onClick={handleDeleteAll}
          className="mt-3 bg-red-700 text-white px-3 py-1 rounded"
        >
          Delete All
        </button>
      )}
    </div>
  );
}

export default TodoApp;
