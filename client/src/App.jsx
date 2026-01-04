import { useEffect, useState } from "react";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import ErrorState from "./components/ErrorState";
import "./css/main.css";
import {
  createTodo,
  deleteTodos,
  getTodos,
  toggleComplete,
} from "./services/api";
import LoadingState from "./components/LoadingState";
import EmptyState from "./components/EmptyState";

function App() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    console.log("Loading todos...");

    async function loadTodos() {
      setError(null);
      setLoading(true);
      try {
        const data = await getTodos();
        setTodos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadTodos();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!newTodo.trim()) return;

    setLoading(true);
    setError(null);
    setSubmitting(true);

    try {
      const createdTodo = await createTodo(newTodo);
      setTodos((curr) => [...curr, createdTodo]);
      setNewTodo("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    const prevTodos = todos;
    setTodos(todos.filter((todo) => todo._id !== id));
    setError(null);

    try {
      await deleteTodos(id);
    } catch (err) {
      setError(err.message);
      setTodos(prevTodos);
    } finally {
      setLoading(false);
    }
  }

  async function handleToggle(id) {
    console.log("checking task");

    const checkedTodo = todos.find((todo) => todo._id === id);
    if (!checkedTodo) return;

    const updatedTodo = {
      ...checkedTodo,
      complete: !checkedTodo.complete,
    };
    setTodos(todos.map((todo) => (todo._id === id ? updatedTodo : todo)));
    setError(null);

    try {
      await toggleComplete(id, {
        complete: updatedTodo.complete,
      });
    } catch (err) {
      setTodos(todos.map((todo) => (todo._id === id ? checkedTodo : todo)));
      setError(err.message);
    }
  }

  return (
    <div className="w-full max-w-5xl min-w-150 px-4">
      <Header />
      {error && <ErrorState error={error} onClose={() => setError(null)} />}
      <TodoForm
        handleSubmit={handleSubmit}
        newTodo={newTodo}
        setNewTodo={setNewTodo}
        submitting={submitting}
        setSubmitting={setSubmitting}
      />
      {loading ? (
        <LoadingState />
      ) : todos.length === 0 ? (
        <EmptyState />
      ) : (
        <TodoList
          todos={todos}
          handleDelete={handleDelete}
          handleToggle={handleToggle}
        />
      )}
    </div>
  );
}

export default App;
