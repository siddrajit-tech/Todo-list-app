import { Trash2 } from "lucide-react";

function TodoItem({ todo, handleDelete, handleToggle }) {
  return (
    <li className="flex items-center gap-4 bg-white py-5 px-4 rounded-xl border border-gray-200">
      <input
        type="checkbox"
        id={`todo-${todo._id}`}
        checked={todo.complete}
        onChange={() => handleToggle(todo._id)}
        className="cursor-pointer className={`shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
        todo.complete
          ? 'bg-blue-500 border-blue-500'
          : 'border-gray-300 hover:border-blue-400 group-hover:border-blue-400'
      }`}"
      />
      <label
        htmlFor="toggle-complete"
        className={`flex-1 cursor-pointer transition-all ${
          todo.complete ? "line-through text-gray-400" : "text-gray-800"
        }`}
      >
        {todo.name}
      </label>
      <Trash2
        className="ml-auto cursor-pointer hover:text-red-600"
        onClick={() => handleDelete(todo._id)}
      />
    </li>
  );
}

export default TodoItem;
