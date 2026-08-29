import { createFileRoute, Link } from "@tanstack/react-router";
import { api } from "~/lib/api";
import { AdSlot } from "~/components/AdSlot";
import { Eyebrow, SeniorityBadge } from "~/components/Badge";
import { SearchBox } from "~/components/SearchBox";
import type { Question, Simulator, StackMeta, ThemeMeta, Track } from "@devterview/data";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [themesRes, stacksRes, simulatorsRes, tracksRes, questionsRes] = await Promise.all([
      api.api.themes.get(),
      api.api.stacks.get(),
      api.api.simulators.get(),
      api.api.tracks.get(),
      api.api.questions.get({ query: { pageSize: "6" } }),
    ]);
    return {
      themes: (themesRes.data ?? []) as ThemeMeta[],
      stacks: (stacksRes.data ?? []) as StackMeta[],
      simulators: (simulatorsRes.data ?? []) as Simulator[],
      tracks: (tracksRes.data ?? []) as Track[],
      trending: (questionsRes.data?.items ?? []) as Question[],
    };
  },
  component: Home,
});

const SENIORITIES = [
  { slug: "junior", label: "Júnior", desc: "Fundamentos sólidos, primeiras vagas." },
  { slug: "pleno", label: "Pleno", desc: "Autonomia e decisões de dia a dia." },
  { slug: "senior", label: "Sênior", desc: "Trade-offs, arquitetura, liderança técnica." },
];

function Home() {
  const { themes, stacks, simulators, tracks, trending } = Route.useLoaderData() as {
    themes: ThemeMeta[];
    stacks: StackMeta[];
    simulators: Simulator[];
    tracks: Track[];
    trending: Question[];
  };

  return (
    <div>
      {/* ---------- HERO ---------- */}
      <section className="border-b border-border bg-bg">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <Eyebrow>devterview --prepare</Eyebrow>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Treine a entrevista antes que ela te treine.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted">
              Simuladores, perguntas comentadas e trilhas de estudo pra dev frontend, backend, full
              stack, mobile, dados e QA. Sem cadastro pra começar. Sem enrolação.
            </p>
            <div className="mt-8">
              <SearchBox />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/simulador/$slug"
                params={{ slug: "react-junior" }}
                className="rounded-md bg-accent px-5 py-3 font-mono text-sm font-medium text-white transition-colors hover:bg-accent-strong"
              >
                Simular entrevista de React
              </Link>
              <Link
                to="/perguntas"
                className="rounded-md border border-border px-5 py-3 font-mono text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                Ver banco de perguntas
              </Link>
            </div>
          </div>

          {/* Demo card — a real question from the bank, not a generic mockup */}
          <div className="rounded-xl border border-border bg-surface p-6 shadow-[0_1px_0_0_theme(colors.border)]">
            <div className="flex items-center justify-between font-mono text-xs text-muted">
              <span>simulador/react-junior</span>
              <span>pergunta 3 de 5</span>
            </div>
            <div className="mt-3 h-1.5 w-full rounded-full bg-border">
              <div className="h-1.5 w-3/5 rounded-full bg-accent" />
            </div>
            <p className="mt-6 font-display text-lg font-medium text-ink">O que é uma closure em JavaScript?</p>
            <div className="mt-4 space-y-2">
              <div className="rounded-md border border-accent bg-accent-soft px-4 py-3 text-sm text-ink">
                Função que retém acesso às variáveis do escopo léxico onde foi criada
                <span className="ml-2 font-mono text-xs text-accent">✓ correta</span>
              </div>
              <div className="rounded-md border border-border px-4 py-3 text-sm text-muted">
                Uma função que só pode ser chamada uma vez
              </div>
              <div className="rounded-md border border-border px-4 py-3 text-sm text-muted">
                Um objeto que encapsula métodos privados usando classes
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TEMAS ---------- */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading eyebrow="temas" title="Estude por tema" desc="Da base (SQL, OO) ao que decide entrevistas sênior (system design)." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {themes.map((theme) => (
            <Link
              key={theme.slug}
              to="/temas/$slug"
              params={{ slug: theme.slug }}
              className="group rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
            >
              <p className="font-display font-medium text-ink group-hover:text-accent">{theme.name}</p>
              <p className="mt-2 text-sm text-muted">{theme.shortDescription}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <AdSlot />
      </div>

      {/* ---------- STACKS ---------- */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading eyebrow="stacks" title="Ou por stack específica" desc="Perguntas que só quem já usou a ferramenta em produção sabe responder." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stacks.map((stack) => (
            <Link
              key={stack.slug}
              to="/stacks/$slug"
              params={{ slug: stack.slug }}
              className="group rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
            >
              <p className="font-mono text-xs uppercase tracking-wide text-muted">{stack.category}</p>
              <p className="mt-1 font-display font-medium text-ink group-hover:text-accent">{stack.name}</p>
              <p className="mt-2 text-sm text-muted">{stack.shortDescription}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- SENIORIDADE ---------- */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeading eyebrow="senioridade" title="Filtra pelo nível que você está mirando" />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {SENIORITIES.map((s) => (
              <Link
                key={s.slug}
                to="/perguntas"
                search={{ seniority: s.slug }}
                className="rounded-lg border border-border bg-bg p-6 transition-colors hover:border-accent"
              >
                <SeniorityBadge seniority={s.slug} />
                <p className="mt-3 font-display text-lg font-medium">{s.label}</p>
                <p className="mt-1 text-sm text-muted">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SIMULADORES POPULARES ---------- */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading eyebrow="simuladores" title="Simuladores mais usados" desc="Configuração pronta: nível, tempo estimado e quantidade de perguntas definidos." />
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {simulators.map((sim) => (
            <Link
              key={sim.slug}
              to="/simulador/$slug"
              params={{ slug: sim.slug }}
              className="group flex items-center justify-between rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
            >
              <div>
                <p className="font-display font-medium text-ink group-hover:text-accent">{sim.title}</p>
                <p className="mt-1 text-sm text-muted">{sim.shortDescription}</p>
                <p className="mt-2 font-mono text-xs text-muted">
                  {sim.questionCount} perguntas · ~{sim.estimatedMinutes} min
                </p>
              </div>
              <span aria-hidden className="font-mono text-xl text-border group-hover:text-accent">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- TRILHAS ---------- */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeading eyebrow="trilhas" title="Não sabe por onde começar? Siga uma trilha" />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {tracks.map((track) => (
              <div key={track.slug} className="rounded-lg border border-border bg-bg p-6">
                <SeniorityBadge seniority={track.seniority} />
                <p className="mt-3 font-display font-medium text-ink">{track.title}</p>
                <p className="mt-2 text-sm text-muted">{track.description}</p>
                <ol className="mt-4 space-y-2 font-mono text-xs text-muted">
                  {track.steps.map((step, i) => (
                    <li key={step.simulatorSlug}>
                      {i + 1}. {step.label}
                    </li>
                  ))}
                </ol>
                <Link
                  to="/simulador/$slug"
                  params={{ slug: track.steps[0]!.simulatorSlug }}
                  className="mt-5 inline-block font-mono text-sm font-medium text-accent hover:text-accent-strong"
                >
                  Começar trilha →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PERGUNTAS EM ALTA ---------- */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading eyebrow="banco de perguntas" title="Perguntas em alta" desc="Uma amostra do que você encontra na biblioteca completa." />
        <div className="mt-8 grid gap-3">
          {trending.map((q) => (
            <Link
              key={q.slug}
              to="/perguntas/$slug"
              params={{ slug: q.slug }}
              className="flex items-center justify-between rounded-md border border-border bg-surface px-5 py-4 transition-colors hover:border-accent"
            >
              <div>
                <p className="font-medium text-ink">{q.title}</p>
                <p className="mt-1 font-mono text-xs text-muted">
                  {q.theme} · {q.category}
                </p>
              </div>
              <SeniorityBadge seniority={q.seniority} />
            </Link>
          ))}
        </div>
        <Link to="/perguntas" className="mt-6 inline-block font-mono text-sm font-medium text-accent hover:text-accent-strong">
          Ver todas as perguntas →
        </Link>
      </section>

      {/* ---------- SEO BLOCK ---------- */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-3xl px-6 py-16 text-sm leading-relaxed text-muted">
          <h2 className="font-display text-xl font-semibold text-ink">
            Um jeito de treinar entrevista técnica que não é só decorar resposta
          </h2>
          <p className="mt-4">
            O devterview reúne simuladores, perguntas comentadas e trilhas de estudo organizadas por
            tema (algoritmos, SQL, system design, frontend, backend, comportamental e mais), por
            stack (React, Node.js, TypeScript, PostgreSQL, Docker e mais) e por senioridade — júnior,
            pleno e sênior. Cada pergunta vem com resposta esperada, explicação didática e o motivo
            pelo qual entrevistadores perguntam aquilo, não só o texto pra decorar.
          </p>
          <p className="mt-4">
            É gratuito, funciona sem cadastro, e o objetivo é simples: quando a pergunta cair de
            verdade numa entrevista, você já ter pensado sobre ela antes.
          </p>
        </div>
      </section>

      {/* ---------- CTA FINAL ---------- */}
      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <p className="font-display text-2xl font-semibold text-white sm:text-3xl">
            Sua próxima entrevista já tem data marcada?
          </p>
          <p className="mt-3 text-white/70">Comece com uma simulação de 15 minutos agora.</p>
          <Link
            to="/simulador/$slug"
            params={{ slug: "backend-junior" }}
            className="mt-6 inline-block rounded-md bg-accent px-6 py-3 font-mono text-sm font-medium text-white transition-colors hover:bg-accent-strong"
          >
            $ iniciar simulação
          </Link>
        </div>
      </section>
    </div>
  );
}

function SectionHeading({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">{title}</h2>
      {desc ? <p className="mt-2 max-w-xl text-muted">{desc}</p> : null}
    </div>
  );
}
