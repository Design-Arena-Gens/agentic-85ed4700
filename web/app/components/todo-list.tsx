"use client";

import { Todo } from "../types";
import { TodoItem } from "./todo-item";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onRename: (id: string, title: string) => void;
};

export function TodoList({ todos, onToggle, onRemove, onRename }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-12 text-center">
        <span className="text-lg font-semibold text-zinc-700">
          Nothing here yet.
        </span>
        <p className="text-sm text-zinc-500">
          Add your first task to get started.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onRemove={onRemove}
          onRename={onRename}
        />
      ))}
    </ul>
  );
}
