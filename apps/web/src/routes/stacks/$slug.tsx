import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { api } from "~/lib/api";
import { Eyebrow, SeniorityBadge, DifficultyBadge } from "~/components/Badge";
import { AdSlot } from "~/components/AdSlot";
import type { Question, Simulator, StackMeta, ThemeMeta } from "@devterview/data";

export const Route = createFileRoute("/stacks/$slug")({
  loader: async ({ params }) => {
    const res = await api.api.stacks({ slug: params.slug }).get();
    if (!res.data || "error" in res.data) throw notFound();
    return res.data as {
      stack: StackMeta;
      questions: Question[];
      simulators: Simulator[];
      relatedThemes: ThemeMeta[];
    };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `Perguntas de entrevista de ${loaderData.stack.name} | devterview` },
            { name: "description", content: loaderData.stack.shortDescription },
          ],
        }
      : {},
  component: StackPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <p className="font-display text-2xl font-semibold">Stack não encontrada</p>
      <Link to="/" className="mt-4 inline-block font-mono text-sm text-accent">
        ← voltar pra home
      </Link>
    </div>
  ),
});

function StackPage() {
  const { stack, questions, simulators, relatedThemes } = Route.useLoaderData() as {
    stack: StackMeta;
    questions: Question[];
    simulators: Simulator[];
    relatedThemes: ThemeMeta[];
  };
  const bySeniority = {
    junior: questions.filter((q) => q.seniority === "junior"),
    pleno: questions.filter((q) => q.seniority === "pleno"),
    senior: questions.filter((q) => q.seniority === "senior"),
  };
  const challenges = questions.filter((q) => q.answer_type === "scenario");

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <Eyebrow>{stack.category}</Eyebrow>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">{stack.name}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{stack.intro}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-4xl gap-12 px-6 py-14 lg:grid-cols-[1fr_280px]">
        <div>
          {simulators.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-semibold text-ink">Simulador de {stack.name}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {simulators.map((sim) => (
                  <Link
                    key={sim.slug}
                    to="/simulador/$slug"
                    params={{ slug: sim.slug }}
                    className="rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent"
                  >
                    <p className="font-medium text-ink">{sim.title}</p>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {sim.questionCount} perguntas · ~{sim.estimatedMinutes} min
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Tópicos por senioridade */}
          <section className="mt-12">
            <h2 className="font-display text-xl font-semibold text-ink">Tópicos por senioridade</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {(["junior", "pleno", "senior"] as const).map((sen) => (
                <div key={sen} className="rounded-lg border border-border bg-surface p-4">
                  <SeniorityBadge seniority={sen} />
                  <ul className="mt-3 space-y-2">
                    {bySeniority[sen].length === 0 && <li className="text-sm text-muted">Em breve</li>}
                    {bySeniority[sen].map((q) => (
                      <li key={q.slug}>
                        <Link to="/perguntas/$slug" params={{ slug: q.slug }} className="text-sm text-ink hover:text-accent">
                          {q.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div className="my-10">
            <AdSlot />
          </div>

          {/* Desafios práticos */}
          {challenges.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-semibold text-ink">Desafios práticos</h2>
              <p className="mt-2 text-sm text-muted">
                Cenários reais pra resolver em voz alta, como numa entrevista de verdade — não é
                múltipla escolha.
              </p>
              <ul className="mt-4 space-y-3">
                {challenges.map((q) => (
                  <li key={q.slug} className="rounded-lg border border-border bg-surface p-4">
                    <Link to="/perguntas/$slug" params={{ slug: q.slug }} className="font-medium text-ink hover:text-accent">
                      {q.title}
                    </Link>
                    <p className="mt-1 text-sm text-muted">{q.question}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Todas as perguntas */}
          <section className="mt-12">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-ink">Perguntas mais cobradas</h2>
              <Link
                to="/perguntas"
                search={{ stack: stack.slug }}
                className="font-mono text-sm text-accent hover:text-accent-strong"
              >
                ver todas →
              </Link>
            </div>
            <ul className="mt-4 divide-y divide-border rounded-lg border border-border bg-surface">
              {questions.map((q) => (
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
                    <DifficultyBadge difficulty={q.difficulty} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside>
          <p className="font-mono text-xs uppercase tracking-wide text-muted">Temas relacionados</p>
          <div className="mt-3 space-y-2">
            {relatedThemes.map((theme) => (
              <Link
                key={theme.slug}
                to="/temas/$slug"
                params={{ slug: theme.slug }}
                className="block rounded-md border border-border bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-accent"
              >
                {theme.name}
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
