"use client";

import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { FilterBar } from "./components/filter-bar";
import { TodoForm } from "./components/todo-form";
import { TodoList } from "./components/todo-list";
import { Todo, TodoFilter } from "./types";

type TodoAction =
  | { type: "hydrate"; payload: Todo[] }
  | { type: "add"; payload: Todo }
  | { type: "toggle"; payload: string }
  | { type: "remove"; payload: string }
  | { type: "rename"; payload: { id: string; title: string } }
  | { type: "clearCompleted" };

const STORAGE_KEY = "agentic-todo-list";

function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case "hydrate":
      return action.payload;
    case "add":
      return [action.payload, ...state];
    case "toggle":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo,
      );
    case "remove":
      return state.filter((todo) => todo.id !== action.payload);
    case "rename":
      return state.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, title: action.payload.title }
          : todo,
      );
    case "clearCompleted":
      return state.filter((todo) => !todo.completed);
    default:
      return state;
  }
}

export default function Home() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [filter, setFilter] = useState<TodoFilter>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const hasHydratedRef = useRef(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: Todo[] = JSON.parse(stored);
        dispatch({ type: "hydrate", payload: parsed });
      }
    } catch {
      // ignore malformed payloads
    }
    hasHydratedRef.current = true;
  }, []);

  useEffect(() => {
    if (!hasHydratedRef.current) return;

    if (todos.length === 0) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const filteredTodos = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return todos
      .filter((todo) => {
        if (filter === "active") {
          return !todo.completed;
        }
        if (filter === "completed") {
          return todo.completed;
        }
        return true;
      })
      .filter((todo) =>
        term ? todo.title.toLowerCase().includes(term) : true,
      )
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [todos, filter, searchTerm]);

  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = todos.length - completedCount;

  return (
    <div className="min-h-screen bg-zinc-50 py-16 font-sans text-zinc-900">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6">
        <header className="flex flex-col gap-3">
          <span className="inline-flex w-max items-center gap-2 rounded-full bg-zinc-900 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-white">
            Tasks
          </span>
          <h1 className="text-4xl font-semibold tracking-tight">
            Keep track of what matters today.
          </h1>
          <p className="max-w-lg text-base text-zinc-500">
            Capture tasks, track progress, and focus on the work that moves the
            needle. Everything stays on this device.
          </p>
        </header>

        <section className="flex flex-col gap-6 rounded-3xl bg-white p-8 shadow-xl shadow-zinc-200/60">
          <TodoForm
            onAdd={(title) =>
              dispatch({
                type: "add",
                payload: {
                  id: crypto.randomUUID(),
                  title,
                  completed: false,
                  createdAt: Date.now(),
                },
              })
            }
          />

          <FilterBar
            activeFilter={filter}
            onFilterChange={setFilter}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <TodoList
            todos={filteredTodos}
            onToggle={(id) => dispatch({ type: "toggle", payload: id })}
            onRemove={(id) => dispatch({ type: "remove", payload: id })}
            onRename={(id, title) =>
              dispatch({ type: "rename", payload: { id, title } })
            }
          />

          <footer className="flex flex-col gap-4 border-t border-zinc-100 pt-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span>
                {activeCount} active {activeCount === 1 ? "task" : "tasks"}
              </span>
              <span>•</span>
              <span>
                {completedCount} completed{" "}
                {completedCount === 1 ? "task" : "tasks"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => dispatch({ type: "clearCompleted" })}
              disabled={completedCount === 0}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                completedCount === 0
                  ? "cursor-not-allowed border-zinc-200 text-zinc-300"
                  : "border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900"
              }`}
            >
              Clear Completed
            </button>
          </footer>
        </section>
      </main>
    </div>
  );
}
