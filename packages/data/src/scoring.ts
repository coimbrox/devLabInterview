import type { Difficulty, Question } from "./types";

const DIFFICULTY_WEIGHT: Record<Difficulty, number> = {
  facil: 1,
  medio: 2,
  dificil: 3,
};

export interface QuestionAnswer {
  questionSlug: string;
  /** Self-reported (open_text/scenario/flashcard) or auto-graded (multiple_choice) correctness. */
  correct: boolean;
}

export interface CategoryScore {
  category: string;
  scorePercent: number;
  correctWeight: number;
  totalWeight: number;
}

export type RecommendationLevel = "reforcar-base" | "intermediario" | "pronto";

export interface SimulationResult {
  totalScorePercent: number;
  correctCount: number;
  totalCount: number;
  byCategory: CategoryScore[];
  strengths: string[];
  weaknesses: string[];
  recommendationLevel: RecommendationLevel;
  recommendationLabel: string;
  recommendationCopy: string;
  wrongQuestions: Question[];
}

/**
 * Pontuação ponderada por dificuldade: uma pergunta difícil vale mais que uma fácil.
 * below 40% => precisa reforçar base | 40–70% => intermediário | acima de 70% => pronto
 *
 * Função PURA: o chamador resolve as perguntas (por slug) antes e passa aqui.
 * Respostas cujo slug não está em `questions` são ignoradas.
 */
export function scoreSimulation(
  answers: QuestionAnswer[],
  questions: Question[],
): SimulationResult {
  const bySlug = new Map(questions.map((q) => [q.slug, q]));
  const resolved = answers
    .map((a) => ({ answer: a, question: bySlug.get(a.questionSlug) }))
    .filter((x): x is { answer: QuestionAnswer; question: Question } => Boolean(x.question));

  let correctWeight = 0;
  let totalWeight = 0;
  const categoryMap = new Map<string, { correct: number; total: number }>();

  for (const { answer, question } of resolved) {
    const weight = DIFFICULTY_WEIGHT[question.difficulty];
    totalWeight += weight;
    if (answer.correct) correctWeight += weight;

    const bucket = categoryMap.get(question.category) ?? { correct: 0, total: 0 };
    bucket.total += weight;
    if (answer.correct) bucket.correct += weight;
    categoryMap.set(question.category, bucket);
  }

  const totalScorePercent = totalWeight > 0 ? Math.round((correctWeight / totalWeight) * 100) : 0;

  const byCategory: CategoryScore[] = Array.from(categoryMap.entries()).map(([category, v]) => ({
    category,
    scorePercent: v.total > 0 ? Math.round((v.correct / v.total) * 100) : 0,
    correctWeight: v.correct,
    totalWeight: v.total,
  }));

  const strengths = byCategory.filter((c) => c.scorePercent >= 70).map((c) => c.category);
  const weaknesses = byCategory.filter((c) => c.scorePercent < 40).map((c) => c.category);

  const recommendationLevel: RecommendationLevel =
    totalScorePercent < 40 ? "reforcar-base" : totalScorePercent <= 70 ? "intermediario" : "pronto";

  const recommendationCopyMap: Record<RecommendationLevel, { label: string; copy: string }> = {
    "reforcar-base": {
      label: "Precisa reforçar a base",
      copy: "Ainda faltam fundamentos sólidos nesse tema. Revise as explicações das perguntas erradas antes de tentar outra simulação — priorize as categorias mais fracas abaixo.",
    },
    intermediario: {
      label: "Nível intermediário",
      copy: "A base está ali, mas ainda com lacunas. Foque nas categorias abaixo da média antes de simular novamente — normalmente é questão de prática, não de teoria faltando.",
    },
    pronto: {
      label: "Pronto para entrevistas desse nível",
      copy: "Bom domínio do conteúdo cobrado nesse nível. Vale simular a próxima senioridade ou um tema adjacente para continuar testando os limites.",
    },
  };

  const correctCount = resolved.filter((r) => r.answer.correct).length;
  const wrongQuestions = resolved.filter((r) => !r.answer.correct).map((r) => r.question);

  return {
    totalScorePercent,
    correctCount,
    totalCount: resolved.length,
    byCategory,
    strengths,
    weaknesses,
    recommendationLevel,
    recommendationLabel: recommendationCopyMap[recommendationLevel].label,
    recommendationCopy: recommendationCopyMap[recommendationLevel].copy,
    wrongQuestions,
  };
}
