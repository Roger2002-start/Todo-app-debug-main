
import { useEffect, useState } from "react";
import { STARTER_TODOS } from "./data";
import { loadTodos, saveTodos } from "./storage";

export function useTodos() {
  const [todos, setTodos] = useState(() =>
    loadTodos(STARTER_TODOS)
  );

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  function addTodo(text) {
    const cleanText = text.trim();

    if (!cleanText) return;

    const newTodo = {
      id: crypto.randomUUID(),
      text: cleanText,
      completed: false,
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
  }

  function toggleTodo(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  function deleteTodo(id) {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  }

  function updateTodo(id, text) {
    const cleanText = text.trim();

    if (!cleanText) return;

    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, text: cleanText }
          : todo
      )
    );
  }

  function clearCompleted() {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => !todo.completed)
    );
  }

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
  };
}
