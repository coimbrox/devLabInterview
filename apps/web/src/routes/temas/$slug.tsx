import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { api } from "~/lib/api";
import { Eyebrow, SeniorityBadge, DifficultyBadge } from "~/components/Badge";
import { AdSlot } from "~/components/AdSlot";
import { faqPageJsonLd, ldScript, type FaqItem } from "~/lib/seo";
import type { Question, Simulator, StackMeta, ThemeMeta } from "@devterview/data";

/** FAQ da página de tema — usada para renderizar e para o JSON-LD (FAQPage). */
function buildThemeFaq(theme: ThemeMeta): FaqItem[] {
  const name = theme.name.toLowerCase();
  return [
    {
      q: `O que os entrevistadores mais avaliam em ${name}?`,
      a: theme.intro,
    },
    {
      q: `Quanto tempo leva pra treinar ${name} até me sentir pronto?`,
      a: "Depende do seu ponto de partida, mas a maioria sente diferença depois de 2-3 simulações completas com revisão das perguntas erradas — é aí que os padrões que se repetem em entrevista real ficam visíveis.",
    },
  ];
}

export const Route = createFileRoute("/temas/$slug")({
  loader: async ({ params }) => {
    const res = await api.api.themes({ slug: params.slug }).get();
    if (!res.data || "error" in res.data) throw notFound();
    return res.data as {
      theme: ThemeMeta;
      questions: Question[];
      simulators: Simulator[];
      relatedStacks: StackMeta[];
    };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.theme.name} — perguntas de entrevista | devterview` },
            { name: "description", content: loaderData.theme.shortDescription },
          ],
          scripts: [ldScript(faqPageJsonLd(buildThemeFaq(loaderData.theme)))],
        }
      : {},
  component: ThemePage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <p className="font-display text-2xl font-semibold">Tema não encontrado</p>
      <Link to="/" className="mt-4 inline-block font-mono text-sm text-accent">
        ← voltar pra home
      </Link>
    </div>
  ),
});

function ThemePage() {
  const { theme, questions, simulators, relatedStacks } = Route.useLoaderData() as {
    theme: ThemeMeta;
    questions: Question[];
    simulators: Simulator[];
    relatedStacks: StackMeta[];
  };

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <Eyebrow>tema</Eyebrow>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">{theme.name}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{theme.intro}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-4xl gap-12 px-6 py-14 lg:grid-cols-[1fr_280px]">
        <div>
          {/* Simuladores relacionados */}
          {simulators.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-semibold text-ink">Simuladores de {theme.name}</h2>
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

          <div className="my-10">
            <AdSlot />
          </div>

          {/* Principais perguntas */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-ink">
                Principais perguntas de {theme.name}
              </h2>
              <Link
                to="/perguntas"
                search={{ theme: theme.slug }}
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
                    <div className="flex shrink-0 gap-2">
                      <DifficultyBadge difficulty={q.difficulty} />
                      <SeniorityBadge seniority={q.seniority} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ / SEO */}
          <section className="mt-14">
            <h2 className="font-display text-xl font-semibold text-ink">Perguntas frequentes</h2>
            <div className="mt-4 space-y-4">
              {buildThemeFaq(theme).map((item) => (
                <details key={item.q} className="rounded-lg border border-border bg-surface p-4">
                  <summary className="cursor-pointer font-medium text-ink">{item.q}</summary>
                  <p className="mt-2 text-sm text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar: stacks relacionadas */}
        <aside>
          <p className="font-mono text-xs uppercase tracking-wide text-muted">Stacks relacionadas</p>
          <div className="mt-3 space-y-2">
            {relatedStacks.map((stack) => (
              <Link
                key={stack.slug}
                to="/stacks/$slug"
                params={{ slug: stack.slug }}
                className="block rounded-md border border-border bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-accent"
              >
                {stack.name}
              </Link>
            ))}
            {relatedStacks.length === 0 && <p className="text-sm text-muted">Sem stacks específicas associadas.</p>}
          </div>
        </aside>
      </div>
    </div>
  );
}
