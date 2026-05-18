import { useEffect, useRef, useState } from "react";

function TodoItem({
  todo,
  toggleTodo,
  deleteTodo,
  editTodo,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    const trimmedText = editText.trim();

    if (!trimmedText) {
      setEditText(todo.text);
      setIsEditing(false);
      return;
    }

    editTodo(todo.id, trimmedText);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  };

  return (
    <div
      className="todo-item"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "12px",
        padding: "12px",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        marginBottom: "10px",
        background: "#fff",
      }}
    >
      {isEditing ? (
        <>
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Edit todo"
            style={{
              flex: 1,
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />

          <button
            onClick={handleSave}
            aria-label={`Save changes to ${todo.text}`}
          >
            Save
          </button>

          <button
            onClick={handleCancel}
            aria-label={`Cancel editing ${todo.text}`}
          >
            Cancel
          </button>
        </>
      ) : (
        <>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              cursor: "pointer",
              flex: 1,
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              aria-label={`Mark ${todo.text} as ${
                todo.completed ? "incomplete" : "complete"
              }`}
            />

            <span
              style={{
                textDecoration: todo.completed
                  ? "line-through"
                  : "none",
                color: todo.completed
                  ? "#9ca3af"
                  : "#111827",
              }}
            >
              {todo.text}
            </span>
          </label>

          <button
            onClick={() => setIsEditing(true)}
            aria-label={`Edit todo: ${todo.text}`}
          >
            ✏️
          </button>

          <button
            onClick={() => deleteTodo(todo.id)}
            aria-label={`Delete todo: ${todo.text}`}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              color: "#ef4444",
              flexShrink: 0,
            }}
          >
            🗑️
          </button>
        </>
      )}
    </div>
  );
}

export default TodoItem;