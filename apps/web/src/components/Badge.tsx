import type { ReactNode } from "react";

const SENIORITY_LABEL: Record<string, string> = {
  junior: "Júnior",
  pleno: "Pleno",
  senior: "Sênior",
};

const DIFFICULTY_LABEL: Record<string, string> = {
  facil: "Fácil",
  medio: "Médio",
  dificil: "Difícil",
};

export function SeniorityBadge({ seniority }: { seniority: string }) {
  return (
    <span className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted">
      {SENIORITY_LABEL[seniority] ?? seniority}
    </span>
  );
}

export function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const tone =
    difficulty === "dificil"
      ? "text-danger bg-danger-soft"
      : difficulty === "medio"
        ? "text-warn bg-warn-soft"
        : "text-accent bg-accent-soft";
  return (
    <span className={`rounded-full px-2.5 py-1 font-mono text-xs ${tone}`}>
      {DIFFICULTY_LABEL[difficulty] ?? difficulty}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
      <span aria-hidden>{"//"}</span>
      {children}
    </p>
  );
}
