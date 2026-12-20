
const STORAGE_KEY = "desklist.todos";

export function loadTodos(fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return fallback;
    }

    const parsed = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return fallback;
    }

    return parsed.map((todo) => ({
      ...todo,
      id: todo.id ?? crypto.randomUUID(),
      text: todo.text ?? "",
      completed: Boolean(todo.completed),
    }));
  } catch (error) {
    console.error("Error loading todos:", error);
    return fallback;
  }
}

export function saveTodos(todos) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(todos)
    );
  } catch (error) {
    console.error("Error saving todos:", error);
  }
}

