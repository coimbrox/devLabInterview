import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-mono text-base font-medium text-ink">
              devterview<span className="text-accent">_</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-muted">
              Prática de entrevista técnica pra quem não tem tempo a perder. Grátis, sem cadastro
              obrigatório, sem enrolação.
            </p>
            <Link
              to="/apoie"
              className="mt-4 inline-block font-mono text-xs text-accent hover:text-accent-strong"
            >
              $ apoie o projeto →
            </Link>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wide text-muted">Temas</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link className="hover:text-accent" to="/temas/$slug" params={{ slug: "sql" }}>SQL e banco de dados</Link></li>
              <li><Link className="hover:text-accent" to="/temas/$slug" params={{ slug: "system-design" }}>System design</Link></li>
              <li><Link className="hover:text-accent" to="/temas/$slug" params={{ slug: "frontend" }}>Frontend</Link></li>
              <li><Link className="hover:text-accent" to="/temas/$slug" params={{ slug: "backend" }}>Backend</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wide text-muted">Stacks</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link className="hover:text-accent" to="/stacks/$slug" params={{ slug: "react" }}>React</Link></li>
              <li><Link className="hover:text-accent" to="/stacks/$slug" params={{ slug: "nodejs" }}>Node.js</Link></li>
              <li><Link className="hover:text-accent" to="/stacks/$slug" params={{ slug: "postgresql" }}>PostgreSQL</Link></li>
              <li><Link className="hover:text-accent" to="/stacks/$slug" params={{ slug: "docker" }}>Docker</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} devterview. Feito por devs, pra devs entrarem na próxima call sem gaguejar.</p>
          <p className="font-mono">git commit -m "ready for the next interview"</p>
        </div>
      </div>
    </footer>
  );
}
