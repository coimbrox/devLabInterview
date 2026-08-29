import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { api } from "~/lib/api";
import { SeniorityBadge, DifficultyBadge } from "~/components/Badge";
import { AdSlot } from "~/components/AdSlot";
import { ldScript, qaPageJsonLd } from "~/lib/seo";
import type { Question } from "@devterview/data";

export const Route = createFileRoute("/perguntas/$slug")({
  loader: async ({ params }) => {
    const res = await api.api.questions({ slug: params.slug }).get();
    if (!res.data || "error" in res.data) throw notFound();
    return res.data as { question: Question; related: Question[]; followUps: Question[] };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.question.title} | devterview` },
            { name: "description", content: loaderData.question.short_answer },
          ],
          scripts: [ldScript(qaPageJsonLd(loaderData.question))],
        }
      : {},
  component: QuestionDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <p className="font-display text-2xl font-semibold">Pergunta não encontrada</p>
      <Link to="/perguntas" className="mt-4 inline-block font-mono text-sm text-accent">
        ← voltar pra biblioteca
      </Link>
    </div>
  ),
});

function QuestionDetail() {
  const { question, related, followUps } = Route.useLoaderData() as {
    question: Question;
    related: Question[];
    followUps: Question[];
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="flex flex-wrap items-center gap-2">
        <Link to="/temas/$slug" params={{ slug: question.theme }} className="font-mono text-xs uppercase tracking-wide text-accent hover:text-accent-strong">
          {question.theme}
        </Link>
        {question.stack && (
          <>
            <span className="text-muted">·</span>
            <Link to="/stacks/$slug" params={{ slug: question.stack }} className="font-mono text-xs uppercase tracking-wide text-accent hover:text-accent-strong">
              {question.stack}
            </Link>
          </>
        )}
      </div>

      <h1 className="mt-3 font-display text-3xl font-semibold text-ink">{question.title}</h1>
      <div className="mt-4 flex gap-2">
        <DifficultyBadge difficulty={question.difficulty} />
        <SeniorityBadge seniority={question.seniority} />
        <span className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted">
          {question.category}
        </span>
      </div>

      <section className="mt-8 rounded-lg border border-border bg-surface p-6">
        <p className="font-mono text-xs uppercase tracking-wide text-muted">Pergunta</p>
        <p className="mt-2 text-lg text-ink">{question.question}</p>
      </section>

      <section className="mt-6 rounded-lg border border-accent/30 bg-accent-soft p-6">
        <p className="font-mono text-xs uppercase tracking-wide text-accent">Resposta esperada</p>
        <p className="mt-2 text-ink">{question.expected_answer}</p>
      </section>

      <section className="mt-6">
        <p className="font-mono text-xs uppercase tracking-wide text-muted">Por que perguntam isso</p>
        <p className="mt-2 text-muted">{question.explanation}</p>
      </section>

      {question.tags.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {question.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="my-10">
        <AdSlot />
      </div>

      {(followUps.length > 0 || related.length > 0) && (
        <section className="grid gap-8 sm:grid-cols-2">
          {followUps.length > 0 && (
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wide text-muted">Perguntas de acompanhamento</h2>
              <ul className="mt-3 space-y-2">
                {followUps.map((q) => (
                  <li key={q.slug}>
                    <Link to="/perguntas/$slug" params={{ slug: q.slug }} className="text-sm font-medium text-ink hover:text-accent">
                      {q.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {related.length > 0 && (
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wide text-muted">Relacionadas</h2>
              <ul className="mt-3 space-y-2">
                {related.map((q) => (
                  <li key={q.slug}>
                    <Link to="/perguntas/$slug" params={{ slug: q.slug }} className="text-sm font-medium text-ink hover:text-accent">
                      {q.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
