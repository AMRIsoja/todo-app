import { useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import EmptyState from "./components/EmptyState";

function App() {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState("all");
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active = total - completed;

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) =>
      prev.filter((todo) => todo.id !== id)
    );
  };

  const editTodo = (id, newText) => {
  const trimmedText = newText.trim();

  if (!trimmedText) return;

  setTodos((prev) =>
    prev.map((todo) =>
      todo.id === id
        ? { ...todo, text: trimmedText }
        : todo
    )
  );
};

  // 🎯 FILTER LOGIC
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // "all"
  });

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto" }}>

	<div className="app">
    <div className="card">
      <h1 className="title">Todo App</h1>
      <p className="subtitle">
        Organize your tasks and stay productive.
      </p>

      <TodoForm setTodos={setTodos} />

      {/* Stats UI */}
      {/* Filter Buttons */}
      {/* EmptyState or TodoList */}
    </div>
  </div>
  <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    margin: "15px 0",
    padding: "10px",
    background: "#f9fafb",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    fontSize: "14px",
  }}
>
  <span>Total: {total}</span>
  <span>Active: {active}</span>
  <span>Completed: {completed}</span>
</div>

      {/* FILTER BUTTONS */}
<div style={{ margin: "15px 0", display: "flex", gap: "10px" }}>
  {["all", "active", "completed"].map((type) => (
    <button
      key={type}
      onClick={() => setFilter(type)}
      style={{
        padding: "6px 12px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        cursor: "pointer",
        background: filter === type ? "#2563eb" : "white",
        color: filter === type ? "white" : "black",
      }}
    >
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </button>
  ))}
</div>
  {filteredTodos.length === 0 ? (
  <div
    style={{
      textAlign: "center",
      marginTop: "40px",
      color: "#6b7280",
    }}
  >
    {filter === "all" && <h3>No todos yet 📝</h3>}
    {filter === "active" && <h3>No active tasks 🎉</h3>}
    {filter === "completed" && <h3>No completed tasks yet ⏳</h3>}

    <p style={{ marginTop: "8px" }}>
      {filter === "all"
        ? "Start by adding your first task"
        : "Change filter or add more tasks"}
    </p>
  </div>
) : (
  <TodoList
    todos={filteredTodos}
    toggleTodo={toggleTodo}
    deleteTodo={deleteTodo}
    editTodo={editTodo}
  />
)}
    </div>
  );
}

export default App;
