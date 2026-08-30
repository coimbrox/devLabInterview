import { describe, expect, it } from "vitest";
import { scoreSimulation, type QuestionAnswer } from "./scoring";
import type { Question } from "./types";

/** Fábrica mínima de Question para os testes — só os campos que o scoring usa. */
function q(slug: string, difficulty: Question["difficulty"], category: string): Question {
  return {
    id: slug,
    slug,
    title: slug,
    question: "",
    expected_answer: "",
    short_answer: "",
    explanation: "",
    category,
    theme: "sql",
    stack: null,
    difficulty,
    seniority: "pleno",
    tags: [],
    answer_type: "open_text",
    estimated_time: 60,
    follow_up_questions: [],
    related_questions: [],
  };
}

const FACIL_A = q("facil-a", "facil", "Consultas"); // peso 1
const FACIL_B = q("facil-b", "facil", "Consultas"); // peso 1
const MEDIO = q("medio", "medio", "Performance"); // peso 2
const DIFICIL = q("dificil", "dificil", "Transações"); // peso 3
const POOL = [FACIL_A, FACIL_B, MEDIO, DIFICIL];

const answer = (questionSlug: string, correct: boolean): QuestionAnswer => ({ questionSlug, correct });

describe("scoreSimulation — pontuação total ponderada por dificuldade", () => {
  it("100% quando tudo está certo", () => {
    const r = scoreSimulation([answer("facil-a", true), answer("dificil", true)], POOL);
    expect(r.totalScorePercent).toBe(100);
    expect(r.correctCount).toBe(2);
    expect(r.totalCount).toBe(2);
    expect(r.wrongQuestions).toHaveLength(0);
  });

  it("0% quando tudo está errado", () => {
    const r = scoreSimulation([answer("facil-a", false), answer("dificil", false)], POOL);
    expect(r.totalScorePercent).toBe(0);
    expect(r.correctCount).toBe(0);
    expect(r.wrongQuestions.map((x) => x.slug)).toEqual(["facil-a", "dificil"]);
  });

  it("pesa difícil (3) mais que fácil (1): acertar só a difícil = 75%", () => {
    const r = scoreSimulation([answer("facil-a", false), answer("dificil", true)], POOL);
    expect(r.totalScorePercent).toBe(75);
  });

  it("acertar só a fácil de um par fácil+difícil = 25%", () => {
    const r = scoreSimulation([answer("facil-a", true), answer("dificil", false)], POOL);
    expect(r.totalScorePercent).toBe(25);
  });

  it("lista vazia não quebra e devolve 0%", () => {
    const r = scoreSimulation([], POOL);
    expect(r.totalScorePercent).toBe(0);
    expect(r.totalCount).toBe(0);
    expect(r.byCategory).toEqual([]);
  });

  it("ignora slugs que não estão no conjunto de perguntas passado", () => {
    const r = scoreSimulation([answer("facil-a", true), answer("nao-existe", false)], POOL);
    expect(r.totalCount).toBe(1);
    expect(r.totalScorePercent).toBe(100);
  });
});

describe("scoreSimulation — score por categoria", () => {
  it("agrupa por Question.category e calcula o percentual de cada uma", () => {
    const r = scoreSimulation(
      [answer("facil-a", true), answer("facil-b", false), answer("medio", true)],
      POOL,
    );
    const byCat = Object.fromEntries(r.byCategory.map((c) => [c.category, c.scorePercent]));
    expect(byCat["Consultas"]).toBe(50);
    expect(byCat["Performance"]).toBe(100);
  });
});

describe("scoreSimulation — pontos fortes e fracos", () => {
  it("forte = categoria com score >= 70%", () => {
    const r = scoreSimulation([answer("medio", true)], POOL);
    expect(r.strengths).toContain("Performance");
    expect(r.weaknesses).not.toContain("Performance");
  });

  it("fraco = categoria com score < 40%", () => {
    const r = scoreSimulation([answer("facil-a", false), answer("facil-b", false)], POOL);
    expect(r.weaknesses).toContain("Consultas");
    expect(r.strengths).not.toContain("Consultas");
  });

  it("categoria entre 40% e 70% não é forte nem fraca (zona sem sinal)", () => {
    const r = scoreSimulation([answer("facil-a", true), answer("facil-b", false)], POOL);
    expect(r.strengths).not.toContain("Consultas");
    expect(r.weaknesses).not.toContain("Consultas");
  });
});

describe("scoreSimulation — nível de recomendação", () => {
  it("25% (< 40) → reforcar-base", () => {
    const r = scoreSimulation([answer("facil-a", true), answer("dificil", false)], POOL);
    expect(r.totalScorePercent).toBe(25);
    expect(r.recommendationLevel).toBe("reforcar-base");
    expect(r.recommendationLabel).toMatch(/base/i);
  });

  it("40% (limite inferior, inclusivo) → intermediario", () => {
    const r = scoreSimulation([answer("medio", true), answer("dificil", false)], POOL);
    expect(r.totalScorePercent).toBe(40);
    expect(r.recommendationLevel).toBe("intermediario");
  });

  it("75% (> 70) → pronto", () => {
    const r = scoreSimulation([answer("facil-a", false), answer("dificil", true)], POOL);
    expect(r.totalScorePercent).toBe(75);
    expect(r.recommendationLevel).toBe("pronto");
    expect(r.recommendationLabel).toMatch(/pronto/i);
  });

  it("100% → pronto", () => {
    const r = scoreSimulation([answer("facil-a", true), answer("dificil", true)], POOL);
    expect(r.recommendationLevel).toBe("pronto");
  });
});
