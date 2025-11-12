"use client";

import { ChangeEvent, useState } from "react";
import { Todo } from "../types";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onRename: (id: string, title: string) => void;
};

export function TodoItem({ todo, onToggle, onRemove, onRename }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  const handleBlur = () => {
    const trimmed = draft.trim();

    if (!trimmed) {
      setDraft(todo.title);
    } else if (trimmed !== todo.title) {
      onRename(todo.id, trimmed);
    }

    setIsEditing(false);
  };

  const handleCheckboxChange = (event: ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    onToggle(todo.id);
  };

  return (
    <li className="group flex items-center gap-3 rounded-lg border border-transparent bg-white p-4 shadow-sm transition hover:border-zinc-200 hover:shadow">
      <label className="flex flex-1 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleCheckboxChange}
          className="h-5 w-5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-400"
        />
        {isEditing ? (
          <input
            autoFocus
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={handleBlur}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleBlur();
              }
              if (event.key === "Escape") {
                event.preventDefault();
                setDraft(todo.title);
                setIsEditing(false);
              }
            }}
            className="w-full rounded bg-zinc-100 px-3 py-1 text-base outline-none focus:ring-2 focus:ring-zinc-300"
          />
        ) : (
          <span
            onDoubleClick={() => setIsEditing(true)}
            className={`text-base transition ${todo.completed ? "text-zinc-400 line-through" : "text-zinc-800"}`}
          >
            {todo.title}
          </span>
        )}
      </label>
      <div className="flex items-center gap-2">
        {!isEditing ? (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="hidden rounded-md border border-zinc-200 px-3 py-1 text-sm font-semibold text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-900 group-hover:inline-flex"
          >
            Edit
          </button>
        ) : null}
        <button
          type="button"
          onClick={() => onRemove(todo.id)}
          className="rounded-md border border-transparent px-3 py-1 text-sm font-semibold text-rose-500 transition hover:border-rose-200 hover:bg-rose-50"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
