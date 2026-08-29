import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";

export function SearchBox() {
  const [value, setValue] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    navigate({ to: "/perguntas", search: { q: value.trim() } });
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md items-center gap-2">
      <div className="flex flex-1 items-center gap-2 rounded-md border border-border bg-surface px-4 py-3">
        <span aria-hidden className="font-mono text-accent">
          $
        </span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="buscar por 'react', 'sql', 'system design'..."
          className="w-full bg-transparent font-mono text-sm text-ink placeholder:text-muted focus:outline-none"
          aria-label="Buscar perguntas, temas ou stacks"
        />
      </div>
      <button
        type="submit"
        className="rounded-md border border-border px-4 py-3 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent"
      >
        buscar
      </button>
    </form>
  );
}
