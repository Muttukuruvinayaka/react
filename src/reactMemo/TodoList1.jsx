import React, { useState } from "react";
import TodoItem from "./TodoItem";

const TodoList1 = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React" },
    { id: 2, text: "Learn useMemo" },
    { id: 3, text: "Learn React.memo" },
  ]);
  const [newTodo, setNewTodo] = useState("");

  const addTodo = () => {
    if (newTodo.trim() === "") return;
    setTodos([...todos, { id: todos.length + 1, text: newTodo }]);
    setNewTodo("");
  };

  return (
    <>
      <div style={{ padding: 20 }}>
        <h2>Todo List</h2>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add new todo"
        />
        <button onClick={addTodo}>Add Todo</button>

        <ul style={{ marginTop: 10 }}>
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      </div>
    </>
  );
};

export default TodoList1;
