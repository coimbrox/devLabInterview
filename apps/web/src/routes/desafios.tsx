import { createFileRoute, Link } from "@tanstack/react-router";
import { api } from "~/lib/api";
import { Eyebrow, SeniorityBadge, DifficultyBadge } from "~/components/Badge";
import { AdSlot } from "~/components/AdSlot";
import type { Question, Simulator, ThemeMeta } from "@devterview/data";

export const Route = createFileRoute("/desafios")({
  loader: async () => {
    const [scenarioRes, englishRes] = await Promise.all([
      api.api.questions.get({ query: { answerType: "scenario", pageSize: "100" } }),
      api.api.themes({ slug: "ingles" }).get(),
    ]);

    const english =
      englishRes.data && !("error" in englishRes.data)
        ? (englishRes.data as {
            theme: ThemeMeta;
            questions: Question[];
            simulators: Simulator[];
          })
        : null;

    return {
      scenarios: (scenarioRes.data?.items ?? []) as Question[],
      english,
    };
  },
  head: () => ({
    meta: [
      { title: "Desafios abertos de entrevista — cenários para raciocinar em voz alta | devterview" },
      {
        name: "description",
        content:
          "Desafios de entrevista técnica em formato aberto: system design, debugging e decisões de arquitetura para você estruturar o raciocínio em voz alta. Inclui desafios em inglês.",
      },
    ],
  }),
  component: ChallengesPage,
});

function ChallengesPage() {
  const { scenarios, english } = Route.useLoaderData() as {
    scenarios: Question[];
    english: { theme: ThemeMeta; questions: Question[]; simulators: Simulator[] } | null;
  };

  const englishSlugs = new Set(english?.questions.map((q) => q.slug) ?? []);
  const ptScenarios = scenarios.filter((q) => !englishSlugs.has(q.slug));

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <Eyebrow>desafios</Eyebrow>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Desafios abertos: raciocine em voz alta, como na entrevista real
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            Sem múltipla escolha. Cada desafio é um cenário para você estruturar o raciocínio como
            faria na frente do entrevistador — system design, debugging em produção, decisões de
            arquitetura. A autoavaliação é sobre o processo, não sobre acertar uma resposta única.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-6 py-14">
        {/* ---------- Desafios em inglês (destaque) ---------- */}
        {english && english.questions.length > 0 && (
          <section className="rounded-xl border border-accent/40 bg-accent-soft/50 p-6 sm:p-8">
            <Eyebrow>desafios em inglês</Eyebrow>
            <h2 className="mt-3 font-display text-2xl font-semibold text-ink">{english.theme.name}</h2>
            <p className="mt-3 max-w-2xl text-muted">{english.theme.intro}</p>

            <ul className="mt-6 divide-y divide-border rounded-lg border border-border bg-surface">
              {english.questions.map((q) => (
                <li key={q.slug}>
                  <Link
                    to="/perguntas/$slug"
                    params={{ slug: q.slug }}
                    className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-bg"
                  >
                    <div>
                      <p className="font-medium text-ink">{q.title}</p>
                      <p className="mt-1 text-sm text-muted">{q.short_answer}</p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <DifficultyBadge difficulty={q.difficulty} />
                      <SeniorityBadge seniority={q.seniority} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>

            {english.simulators[0] && (
              <Link
                to="/simulador/$slug"
                params={{ slug: english.simulators[0].slug }}
                className="mt-6 inline-block rounded-md bg-accent px-5 py-3 font-mono text-sm font-medium text-white transition-colors hover:bg-accent-strong"
              >
                $ simular entrevista em inglês →
              </Link>
            )}
          </section>
        )}

        <div className="my-10">
          <AdSlot />
        </div>

        {/* ---------- Desafios em português ---------- */}
        <section>
          <h2 className="font-display text-xl font-semibold text-ink">Cenários abertos por tema</h2>
          <p className="mt-2 text-muted">
            Puxados de system design, backend, SQL e frontend — os mesmos cenários que aparecem nas
            páginas de tema, reunidos aqui.
          </p>
          <ul className="mt-5 divide-y divide-border rounded-lg border border-border bg-surface">
            {ptScenarios.map((q) => (
              <li key={q.slug}>
                <Link
                  to="/perguntas/$slug"
                  params={{ slug: q.slug }}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-bg"
                >
                  <div>
                    <p className="font-medium text-ink">{q.title}</p>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {q.theme}
                      {q.stack ? ` · ${q.stack}` : ""}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <DifficultyBadge difficulty={q.difficulty} />
                    <SeniorityBadge seniority={q.seniority} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
