import { createFileRoute, Link } from "@tanstack/react-router";
import { getQuestions, getThemes, getStacks } from "@devterview/data";
import { Eyebrow, SeniorityBadge, DifficultyBadge } from "~/components/Badge";
import type { Question, StackMeta, ThemeMeta } from "@devterview/data";

interface QuestionsSearch {
  theme?: string;
  stack?: string;
  seniority?: string;
  q?: string;
  page?: number;
}

export const Route = createFileRoute("/perguntas/")({
  validateSearch: (search: Record<string, unknown>): QuestionsSearch => ({
    theme: typeof search.theme === "string" ? search.theme : undefined,
    stack: typeof search.stack === "string" ? search.stack : undefined,
    seniority: typeof search.seniority === "string" ? search.seniority : undefined,
    q: typeof search.q === "string" ? search.q : undefined,
    page: search.page ? Number(search.page) : undefined,
  }),
  loaderDeps: ({ search }) => search,
  loader: async ({ deps }) => {
    const [questions, themes, stacks] = await Promise.all([
      getQuestions({
        theme: deps.theme,
        stack: deps.stack,
        seniority: deps.seniority,
        page: deps.page ?? 1,
        pageSize: 20,
      }),
      getThemes(),
      getStacks(),
    ]);
    return { ...questions, themes, stacks };
  },
  head: () => ({
    meta: [
      { title: "Biblioteca de perguntas de entrevista dev | devterview" },
      {
        name: "description",
        content: "Todas as perguntas de entrevista técnica, filtráveis por tema, stack e senioridade.",
      },
    ],
  }),
  component: QuestionsLibrary,
});

const SENIORITIES = ["junior", "pleno", "senior"];

function QuestionsLibrary() {
  const search = Route.useSearch();
  const data = Route.useLoaderData() as
    | {
        items: Question[];
        total: number;
        page: number;
        totalPages: number;
        themes: ThemeMeta[];
        stacks: StackMeta[];
      }
    | undefined;
  const navigate = Route.useNavigate();

  const items = data?.items ?? [];
  const themes = data?.themes ?? [];
  const stacks = data?.stacks ?? [];
  const filtered = search.q
    ? items.filter((q: Question) => q.title.toLowerCase().includes(search.q!.toLowerCase()))
    : items;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <Eyebrow>biblioteca</Eyebrow>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">Perguntas de entrevista</h1>
      <p className="mt-3 max-w-xl text-muted">
        {data?.total ?? 0} perguntas comentadas. Filtre por tema, stack ou senioridade.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <select
          value={search.theme ?? ""}
          onChange={(e) => navigate({ search: (prev: QuestionsSearch) => ({ ...prev, theme: e.target.value || undefined, page: undefined }) })}
          className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-sm text-ink"
        >
          <option value="">todos os temas</option>
          {themes.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.name}
            </option>
          ))}
        </select>
        <select
          value={search.stack ?? ""}
          onChange={(e) => navigate({ search: (prev: QuestionsSearch) => ({ ...prev, stack: e.target.value || undefined, page: undefined }) })}
          className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-sm text-ink"
        >
          <option value="">todas as stacks</option>
          {stacks.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
        <select
          value={search.seniority ?? ""}
          onChange={(e) => navigate({ search: (prev: QuestionsSearch) => ({ ...prev, seniority: e.target.value || undefined, page: undefined }) })}
          className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-sm text-ink"
        >
          <option value="">todas as senioridades</option>
          {SENIORITIES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {(search.theme || search.stack || search.seniority || search.q) && (
          <button
            onClick={() => navigate({ search: {} as QuestionsSearch })}
            className="font-mono text-sm text-muted hover:text-ink"
          >
            limpar filtros
          </button>
        )}
      </div>

      <ul className="mt-8 divide-y divide-border rounded-lg border border-border bg-surface">
        {filtered.map((q: Question) => (
          <li key={q.slug}>
            <Link
              to="/perguntas/$slug"
              params={{ slug: q.slug }}
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-bg"
            >
              <div>
                <p className="font-medium text-ink">{q.title}</p>
                <p className="mt-1 font-mono text-xs text-muted">
                  {q.theme}
                  {q.stack ? ` · ${q.stack}` : ""} · {q.category}
                </p>
              </div>
              <div className="flex gap-2">
                <DifficultyBadge difficulty={q.difficulty} />
                <SeniorityBadge seniority={q.seniority} />
              </div>
            </Link>
          </li>
        ))}
        {filtered.length === 0 && <li className="px-5 py-8 text-center text-sm text-muted">Nenhuma pergunta encontrada com esses filtros.</li>}
      </ul>

      {data && data.totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3 font-mono text-sm">
          <button
            disabled={(search.page ?? 1) <= 1}
            onClick={() => navigate({ search: (prev: QuestionsSearch) => ({ ...prev, page: (prev.page ?? 1) - 1 }) })}
            className="rounded-md border border-border px-3 py-1.5 text-ink disabled:opacity-40"
          >
            ← anterior
          </button>
          <span className="text-muted">
            página {data.page} de {data.totalPages}
          </span>
          <button
            disabled={(search.page ?? 1) >= data.totalPages}
            onClick={() => navigate({ search: (prev: QuestionsSearch) => ({ ...prev, page: (prev.page ?? 1) + 1 }) })}
            className="rounded-md border border-border px-3 py-1.5 text-ink disabled:opacity-40"
          >
            próxima →
          </button>
        </div>
      )}
    </div>
  );
}
