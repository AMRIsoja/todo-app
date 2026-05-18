import { useState, useRef } from "react";

function TodoForm({ setTodos }) {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedText = text.trim();

    // Prevent empty todos
    if (!trimmedText) return;

    const newTodo = {
      id: crypto.randomUUID(),
      text: trimmedText,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTodos((prev) => [newTodo, ...prev]);
    setText("");

    // 🎯 Auto focus back to input
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
      <input
	ref={inputRef}
        type="text"
        value={text}
        placeholder="Add a new todo..."
        onChange={(e) => setText(e.target.value)}
        aria-label="Todo input"
        style={{
          flex: 1,
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <button
        type="submit"
        style={{
          padding: "10px 16px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
          background: "#2563eb",
          color: "white",
        }}
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;
