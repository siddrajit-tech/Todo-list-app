import { Loader2, Plus } from "lucide-react";

function TodoForm({ handleSubmit, newTodo, setNewTodo, submitting }) {
  return (
    <form className="w-full flex gap-2 mb-8" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done?"
        required
        autoFocus
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        disabled={submitting}
        className="bg-white min-w-100 flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors flex items-center gap-2 font-medium shadow-sm cursor-pointer"
      >
        {submitting ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <Plus className="w-5 h-5" />
        )}
        Add
      </button>
    </form>
  );
}

export default TodoForm;
