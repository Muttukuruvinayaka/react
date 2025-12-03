import React, { useReducer, useState } from "react";

const TodoApp = () => {
  const todoReducer = (todos, action) => {
    switch (action.type) {
      case "ADD_TODO":
        return [
          ...todos,
          { id: Date.now(), text: action.payload, completed: false },
        ];
    //   case "TOGGLE_TODO":
    //     return todos.map((todo) =>
    //       todo.id === action.payload
    //         ? { ...todo, completed: !todo.completed }
    //         : todo
    //     );
      case "DELETE_TODO":
        return todos.filter((todo) => todo.id !== action.payload);
      default:
        return todos;
    }
  };

  const [todos, dispatch] = useReducer(todoReducer, []);
  const [newTodo, setNewTodo] = useState("");

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim() === "") return;
    dispatch({ type: "ADD_TODO", payload: newTodo });
    setNewTodo(""); // reset input
  };
  return (
    <>
        <div style={{ padding: "20px" }}>
      <h2>Todo List</h2>

      {/* Add Todo */}
      <form onSubmit={handleAddTodo}>
        <input
          type="text"
          placeholder="Enter todo..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {/* Todo Items */}
      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
           
          >
            <span onClick={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}>
              {todo.text}
            </span>
            <button onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}>
             delete
            </button>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
};

export default TodoApp;
