"use client";

import { FormEvent, useRef, useState } from "react";

type TodoFormProps = {
  onAdd: (title: string) => void;
};

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = title.trim();

    if (!trimmed) {
      setError("Please enter a task.");
      inputRef.current?.focus();
      return;
    }

    onAdd(trimmed);
    setTitle("");
    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-2 rounded-xl bg-zinc-100 p-4 shadow-sm sm:flex-row sm:items-center sm:bg-transparent sm:p-0 sm:shadow-none"
    >
      <label htmlFor="task" className="text-sm font-medium text-zinc-500">
        Add Task
      </label>
      <div className="flex w-full items-center gap-2">
        <input
          id="task"
          ref={inputRef}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What do you need to do?"
          className="h-12 flex-1 rounded-lg border border-zinc-200 bg-white px-4 text-base text-zinc-900 outline-none transition focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200"
        />
        <button
          type="submit"
          className="h-12 whitespace-nowrap rounded-lg bg-zinc-900 px-5 text-sm font-semibold text-white transition hover:bg-zinc-700"
        >
          Add
        </button>
      </div>
      {error ? (
        <p className="text-sm font-medium text-rose-500">{error}</p>
      ) : null}
    </form>
  );
}
