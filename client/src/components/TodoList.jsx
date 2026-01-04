import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, handleDelete, handleToggle }) {
  return (
    <ul className="flex flex-col gap-3">
      {todos.map((todo) => (
        <TodoItem
          todo={todo}
          key={todo.id}
          todos={todos}
          handleDelete={handleDelete}
          handleToggle={handleToggle}
        />
      ))}
    </ul>
  );
}

export default TodoList;
