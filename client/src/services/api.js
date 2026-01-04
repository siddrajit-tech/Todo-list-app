const API_URL = "http://localhost:4000";

export async function getTodos() {
  const response = await fetch(`${API_URL}/todos`);
  if (!response.ok) throw new Error("Couldnt fetch todos");
  return response.json();
}

export async function createTodo(newTodo) {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: newTodo,
      complete: false,
    }),
  };
  const response = await fetch(`${API_URL}/todos`, options);
  if (!response.ok) throw new Error("Failed to create todo");
  return response.json();
}

export async function deleteTodos(id) {
  const options = {
    method: "DELETE",
  };
  const response = await fetch(`${API_URL}/todos/${id}`, options);
  if (!response.ok) throw new Error("Failed to delete todo");
}

export async function toggleComplete(id, updates) {
  const options = {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  };
  const response = await fetch(`${API_URL}/todos/${id}`, options);
  if (!response.ok) throw new Error("Failed to update todo");
  return response.json();
}
