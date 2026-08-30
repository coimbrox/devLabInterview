import { Link } from "@tanstack/react-router";

const NAV = [
  { label: "Temas", href: "/temas/sql" },
  { label: "Stacks", href: "/stacks/react" },
  { label: "Desafios", href: "/desafios" },
  { label: "Perguntas", href: "/perguntas" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-0.5 font-mono text-lg font-medium tracking-tight text-ink">
          <span>devterview</span>
          <span className="cursor-blink text-accent">_</span>
        </Link>
        <nav className="hidden items-center gap-8 font-mono text-sm text-muted sm:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="transition-colors hover:text-ink"
              activeProps={{ className: "text-ink" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/simulador/$slug"
          params={{ slug: "sql-pleno" }}
          className="rounded-md bg-accent px-4 py-2 font-mono text-sm font-medium text-white transition-colors hover:bg-accent-strong"
        >
          $ iniciar simulação
        </Link>
      </div>
    </header>
  );
}
