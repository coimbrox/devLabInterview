import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { api } from "~/lib/api";
import { Eyebrow, SeniorityBadge } from "~/components/Badge";
import type { Question, Simulator, SimulationResult } from "@devterview/data";

export const Route = createFileRoute("/simulador/$slug")({
  loader: async ({ params }) => {
    const res = await api.api.simulators({ slug: params.slug }).get();
    if (!res.data || "error" in res.data) throw notFound();
    return res.data as { simulator: Simulator; questions: Question[] };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.simulator.title} | devterview` },
            { name: "description", content: loaderData.simulator.shortDescription },
          ],
        }
      : {},
  component: SimulatorPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <p className="font-display text-2xl font-semibold">Simulador não encontrado</p>
      <Link to="/" className="mt-4 inline-block font-mono text-sm text-accent">
        ← voltar pra home
      </Link>
    </div>
  ),
});

type Stage = "intro" | "running" | "results";

interface Answer {
  questionSlug: string;
  correct: boolean;
}

function SimulatorPage() {
  const { simulator, questions } = Route.useLoaderData();
  const [stage, setStage] = useState<Stage>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (stage !== "running") return;
    const id = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [stage]);

  const currentQuestion = questions[index];

  async function handleAnswer(correct: boolean) {
    if (!currentQuestion) return;
    const next = [...answers, { questionSlug: currentQuestion.slug, correct }];
    setAnswers(next);
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      return;
    }
    // last question — submit
    setSubmitting(true);
    try {
      const res = await api.api.simulators({ slug: simulator.slug }).submit.post({ answers: next });
      if (res.data && "result" in res.data) {
        setResult(res.data.result as SimulationResult);
      }
    } finally {
      setSubmitting(false);
      setStage("results");
    }
  }

  function restart() {
    setStage("intro");
    setIndex(0);
    setAnswers([]);
    setResult(null);
    setElapsedSeconds(0);
  }

  if (stage === "intro") {
    return (
      <IntroScreen
        simulator={simulator}
        onStart={() => {
          setStage("running");
          setElapsedSeconds(0);
        }}
      />
    );
  }

  if (stage === "running" && currentQuestion) {
    return (
      <RunningScreen
        simulator={simulator}
        question={currentQuestion}
        index={index}
        total={questions.length}
        elapsedSeconds={elapsedSeconds}
        submitting={submitting}
        onAnswer={handleAnswer}
      />
    );
  }

  if (stage === "results" && result) {
    return <ResultsScreen simulator={simulator} result={result} onRestart={restart} />;
  }

  return null;
}

function IntroScreen({ simulator, onStart }: { simulator: Simulator; onStart: () => void }) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <Eyebrow>simulador</Eyebrow>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">{simulator.title}</h1>
      <p className="mt-5 text-lg text-muted">{simulator.intro}</p>

      <dl className="mt-8 grid grid-cols-3 gap-4 rounded-lg border border-border bg-surface p-6">
        <div>
          <dt className="font-mono text-xs uppercase tracking-wide text-muted">Perguntas</dt>
          <dd className="mt-1 font-display text-xl font-semibold text-ink">{simulator.questionCount}</dd>
        </div>
        <div>
          <dt className="font-mono text-xs uppercase tracking-wide text-muted">Tempo estimado</dt>
          <dd className="mt-1 font-display text-xl font-semibold text-ink">~{simulator.estimatedMinutes} min</dd>
        </div>
        <div>
          <dt className="font-mono text-xs uppercase tracking-wide text-muted">Nível</dt>
          <dd className="mt-1">
            <SeniorityBadge seniority={simulator.seniority} />
          </dd>
        </div>
      </dl>

      <p className="mt-6 text-sm text-muted">
        Pra cada pergunta você vai poder responder mentalmente (ou em voz alta, como numa entrevista
        real), ver a resposta esperada e se autoavaliar. No final, você recebe uma pontuação por
        categoria e recomendações de estudo.
      </p>

      <button
        onClick={onStart}
        className="mt-8 rounded-md bg-accent px-6 py-3 font-mono text-sm font-medium text-white transition-colors hover:bg-accent-strong"
      >
        $ iniciar
      </button>
    </div>
  );
}

function RunningScreen({
  simulator,
  question,
  index,
  total,
  elapsedSeconds,
  submitting,
  onAnswer,
}: {
  simulator: Simulator;
  question: Question;
  index: number;
  total: number;
  elapsedSeconds: number;
  submitting: boolean;
  onAnswer: (correct: boolean) => void;
}) {
  const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
  const seconds = String(elapsedSeconds % 60).padStart(2, "0");

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <div className="flex items-center justify-between font-mono text-xs text-muted">
        <span>{simulator.title}</span>
        <span>
          {minutes}:{seconds}
        </span>
      </div>
      <div className="mt-3 h-1.5 w-full rounded-full bg-border">
        <div
          className="h-1.5 rounded-full bg-accent transition-all"
          style={{ width: `${(index / total) * 100}%` }}
        />
      </div>
      <p className="mt-2 font-mono text-xs text-muted">
        pergunta {index + 1} de {total}
      </p>

      <QuestionRunner key={question.slug} question={question} onAnswer={onAnswer} disabled={submitting} />
    </div>
  );
}

function QuestionRunner({
  question,
  onAnswer,
  disabled,
}: {
  question: Question;
  onAnswer: (correct: boolean) => void;
  disabled: boolean;
}) {
  const [revealed, setRevealed] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  if (question.answer_type === "multiple_choice" && question.options) {
    return (
      <div className="mt-8">
        <p className="font-display text-xl font-medium text-ink">{question.question}</p>
        <div className="mt-5 space-y-2">
          {question.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            const showState = selectedOption !== null;
            const tone = !showState
              ? "border-border hover:border-accent"
              : opt.correct
                ? "border-accent bg-accent-soft"
                : isSelected
                  ? "border-danger bg-danger-soft"
                  : "border-border opacity-60";
            return (
              <button
                key={opt.id}
                disabled={showState || disabled}
                onClick={() => setSelectedOption(opt.id)}
                className={`block w-full rounded-md border px-4 py-3 text-left text-sm text-ink transition-colors ${tone}`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        {selectedOption !== null && (
          <>
            <p className="mt-4 text-sm text-muted">{question.explanation}</p>
            <button
              disabled={disabled}
              onClick={() => onAnswer(question.options!.find((o) => o.id === selectedOption)!.correct)}
              className="mt-6 rounded-md bg-accent px-5 py-2.5 font-mono text-sm font-medium text-white transition-colors hover:bg-accent-strong disabled:opacity-50"
            >
              próxima →
            </button>
          </>
        )}
      </div>
    );
  }

  // open_text / scenario / flashcard — self-assessed
  return (
    <div className="mt-8">
      <p className="font-display text-xl font-medium text-ink">{question.question}</p>
      {!revealed ? (
        <button
          onClick={() => setRevealed(true)}
          className="mt-6 rounded-md border border-border px-5 py-2.5 font-mono text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {question.answer_type === "flashcard" ? "virar card" : "ver resposta esperada"}
        </button>
      ) : (
        <div className="mt-6 rounded-lg border border-border bg-surface p-5">
          <p className="font-mono text-xs uppercase tracking-wide text-muted">Resposta esperada</p>
          <p className="mt-2 text-sm text-ink">{question.expected_answer}</p>
          <p className="mt-4 font-mono text-xs uppercase tracking-wide text-muted">Por que perguntam isso</p>
          <p className="mt-2 text-sm text-muted">{question.explanation}</p>

          <div className="mt-6 flex gap-3">
            <button
              disabled={disabled}
              onClick={() => onAnswer(true)}
              className="rounded-md bg-accent px-5 py-2.5 font-mono text-sm font-medium text-white transition-colors hover:bg-accent-strong disabled:opacity-50"
            >
              acertei
            </button>
            <button
              disabled={disabled}
              onClick={() => onAnswer(false)}
              className="rounded-md border border-border px-5 py-2.5 font-mono text-sm font-medium text-ink transition-colors hover:border-danger hover:text-danger disabled:opacity-50"
            >
              não acertei
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ResultsScreen({
  simulator,
  result,
  onRestart,
}: {
  simulator: Simulator;
  result: SimulationResult;
  onRestart: () => void;
}) {
  const toneColor =
    result.recommendationLevel === "pronto"
      ? "text-accent"
      : result.recommendationLevel === "intermediario"
        ? "text-warn"
        : "text-danger";

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <Eyebrow>resultado</Eyebrow>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink">{simulator.title}</h1>

      <div className="mt-8 rounded-xl border border-border bg-surface p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-wide text-muted">Score geral</p>
        <p className={`mt-2 font-display text-6xl font-semibold ${toneColor}`}>{result.totalScorePercent}%</p>
        <p className="mt-1 text-sm text-muted">
          {result.correctCount} de {result.totalCount} perguntas certas
        </p>
        <p className={`mt-4 font-mono text-sm font-medium ${toneColor}`}>{result.recommendationLabel}</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">{result.recommendationCopy}</p>
      </div>

      {/* Score por categoria */}
      <section className="mt-10">
        <h2 className="font-display text-lg font-semibold text-ink">Score por categoria</h2>
        <div className="mt-4 space-y-3">
          {result.byCategory.map((cat) => (
            <div key={cat.category}>
              <div className="flex items-center justify-between font-mono text-xs text-muted">
                <span>{cat.category}</span>
                <span>{cat.scorePercent}%</span>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-border">
                <div
                  className={`h-1.5 rounded-full ${cat.scorePercent >= 70 ? "bg-accent" : cat.scorePercent >= 40 ? "bg-warn" : "bg-danger"}`}
                  style={{ width: `${cat.scorePercent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pontos fortes / fracos */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-wide text-accent">Pontos fortes</h3>
          <ul className="mt-2 space-y-1 text-sm text-ink">
            {result.strengths.length === 0 && <li className="text-muted">Nenhuma categoria acima de 70% ainda.</li>}
            {result.strengths.map((s) => (
              <li key={s}>✓ {s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-xs uppercase tracking-wide text-danger">Pontos a reforçar</h3>
          <ul className="mt-2 space-y-1 text-sm text-ink">
            {result.weaknesses.length === 0 && <li className="text-muted">Nenhuma categoria abaixo de 40%. 🎉</li>}
            {result.weaknesses.map((s) => (
              <li key={s}>△ {s}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Perguntas erradas */}
      {result.wrongQuestions.length > 0 && (
        <section className="mt-10">
          <h3 className="font-display text-lg font-semibold text-ink">Revisar perguntas erradas</h3>
          <ul className="mt-4 space-y-2">
            {result.wrongQuestions.map((q) => (
              <li key={q.slug}>
                <Link
                  to="/perguntas/$slug"
                  params={{ slug: q.slug }}
                  className="block rounded-md border border-border bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-accent"
                >
                  {q.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-10 flex flex-wrap gap-3">
        <button
          onClick={onRestart}
          className="rounded-md bg-accent px-5 py-2.5 font-mono text-sm font-medium text-white transition-colors hover:bg-accent-strong"
        >
          refazer simulação
        </button>
        <Link
          to="/"
          className="rounded-md border border-border px-5 py-2.5 font-mono text-sm font-medium text-ink transition-colors hover:border-ink"
        >
          escolher outro simulador
        </Link>
      </div>
    </div>
  );
}
