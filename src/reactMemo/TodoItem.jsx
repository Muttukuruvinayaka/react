import React from "react";

const TodoItem = React.memo(({ todo }) => {
  console.log("TodoItem rendered:", todo.id);
  return (
    <li >
      {todo.text}
    </li>
    
  );
});

export default TodoItem;

