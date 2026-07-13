// ssss

import { useState } from "react";

// A simple Todo App with Create, Read, Update, Delete (CRUD) functionality.
export default function App() {
  // List of todos. Each todo is an object: { id, text, completed }
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React basics", completed: true },
    { id: 2, text: "Build a todo app", completed: false },
  ]);

  // Text currently typed in the "add new task" input
  const [newTask, setNewTask] = useState("");

  // Which todo (by id) is currently being edited, if any
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  // ---------- CREATE ----------
  function handleAddTask(e) {
    e.preventDefault(); // stop the page from refreshing
    if (newTask.trim() === "") return; // ignore empty input

    const newTodo = {
      id: Date.now(), // simple unique id
      text: newTask,
      completed: false,
    };

    setTodos([...todos, newTodo]); // add new todo to the list
    setNewTask(""); // clear the input box
  }

  // ---------- UPDATE (toggle complete) ----------
  function toggleComplete(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  // ---------- UPDATE (edit text) ----------
  function startEditing(todo) {
    setEditingId(todo.id);
    setEditingText(todo.text);
  }

  function saveEdit(id) {
    if (editingText.trim() === "") return;
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: editingText } : todo
      )
    );
    setEditingId(null);
    setEditingText("");
  }

  // ---------- DELETE ----------
  function deleteTask(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>My Todo List</h1>

      {/* Form to add a new task */}
      <form onSubmit={handleAddTask} style={styles.form}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          style={styles.input}
        />
        <button type="submit" style={styles.addButton}>
          Add
        </button>
      </form>

      {/* List of tasks */}
      <ul style={styles.list}>
        {todos.length === 0 && <p style={styles.emptyText}>No tasks yet. Add one above!</p>}

        {todos.map((todo) => (
          <li key={todo.id} style={styles.listItem}>
            {editingId === todo.id ? (
              // ---- Editing mode ----
              <>
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  style={styles.editInput}
                />
                <button onClick={() => saveEdit(todo.id)} style={styles.saveButton}>
                  Save
                </button>
              </>
            ) : (
              // ---- Normal view mode ----
              <>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                  style={styles.checkbox}
                />
                <span
                  style={{
                    ...styles.taskText,
                    textDecoration: todo.completed ? "line-through" : "none",
                    color: todo.completed ? "#999" : "#333",
                  }}
                >
                  {todo.text}
                </span>
                <button onClick={() => startEditing(todo)} style={styles.editButton}>
                  Edit
                </button>
                <button onClick={() => deleteTask(todo.id)} style={styles.deleteButton}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Simple inline styles (kept plain and easy to follow)
const styles = {
  container: {
    maxWidth: 420,
    margin: "40px auto",
    padding: 20,
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    color: "#333",
  },
  form: {
    display: "flex",
    gap: 8,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    padding: 8,
    fontSize: 14,
    border: "1px solid #ccc",
    borderRadius: 4,
  },
  addButton: {
    padding: "8px 14px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: 10,
    backgroundColor: "white",
    borderRadius: 4,
    marginBottom: 8,
    border: "1px solid #eee",
  },
  checkbox: {
    width: 16,
    height: 16,
  },
  taskText: {
    flex: 1,
    fontSize: 14,
  },
  editInput: {
    flex: 1,
    padding: 6,
    fontSize: 14,
    border: "1px solid #ccc",
    borderRadius: 4,
  },
  editButton: {
    padding: "5px 10px",
    backgroundColor: "#2196F3",
    color: "white",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
  },
  saveButton: {
    padding: "5px 10px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
  },
  deleteButton: {
    padding: "5px 10px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
  },
};