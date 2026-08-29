import { describe, expect, it } from "vitest";
import { scoreSimulation, type QuestionAnswer } from "./scoring";
import { getQuestionBySlug } from "./questions";

/**
 * Slugs reais usados nos testes, com a dificuldade/categoria que o conteúdo
 * declara hoje. Se algum deixar de existir, o teste falha aqui de propósito —
 * é o sinal pra revisar o simulador que dependia dele.
 */
const FIXTURES = {
  facilA: "sql-joins-tipos", // facil (peso 1) · categoria "Consultas"
  facilB: "sql-group-by-having", // facil (peso 1) · categoria "Consultas"
  medio: "sql-indices-quando-usar", // medio (peso 2) · categoria "Performance"
  dificil: "sql-transacoes-isolamento", // dificil (peso 3) · categoria "Transações"
} as const;

it("os slugs de fixture existem no banco de conteúdo", () => {
  for (const slug of Object.values(FIXTURES)) {
    expect(getQuestionBySlug(slug), `slug ${slug} sumiu do conteúdo`).toBeDefined();
  }
  expect(getQuestionBySlug(FIXTURES.facilA)?.difficulty).toBe("facil");
  expect(getQuestionBySlug(FIXTURES.medio)?.difficulty).toBe("medio");
  expect(getQuestionBySlug(FIXTURES.dificil)?.difficulty).toBe("dificil");
});

const answer = (questionSlug: string, correct: boolean): QuestionAnswer => ({ questionSlug, correct });

describe("scoreSimulation — pontuação total ponderada por dificuldade", () => {
  it("100% quando tudo está certo", () => {
    const r = scoreSimulation([answer(FIXTURES.facilA, true), answer(FIXTURES.dificil, true)]);
    expect(r.totalScorePercent).toBe(100);
    expect(r.correctCount).toBe(2);
    expect(r.totalCount).toBe(2);
    expect(r.wrongQuestions).toHaveLength(0);
  });

  it("0% quando tudo está errado", () => {
    const r = scoreSimulation([answer(FIXTURES.facilA, false), answer(FIXTURES.dificil, false)]);
    expect(r.totalScorePercent).toBe(0);
    expect(r.correctCount).toBe(0);
    expect(r.wrongQuestions.map((q) => q.slug)).toEqual([FIXTURES.facilA, FIXTURES.dificil]);
  });

  it("pesa difícil (3) mais que fácil (1): acertar só a difícil = 75%", () => {
    // pesos: facil=1, dificil=3 → correto 3 de 4
    const r = scoreSimulation([answer(FIXTURES.facilA, false), answer(FIXTURES.dificil, true)]);
    expect(r.totalScorePercent).toBe(75);
  });

  it("acertar só a fácil de um par fácil+difícil = 25%", () => {
    const r = scoreSimulation([answer(FIXTURES.facilA, true), answer(FIXTURES.dificil, false)]);
    expect(r.totalScorePercent).toBe(25);
  });

  it("lista vazia não quebra e devolve 0%", () => {
    const r = scoreSimulation([]);
    expect(r.totalScorePercent).toBe(0);
    expect(r.totalCount).toBe(0);
    expect(r.byCategory).toEqual([]);
  });

  it("ignora slugs que não existem no conteúdo", () => {
    const r = scoreSimulation([answer(FIXTURES.facilA, true), answer("slug-que-nao-existe", false)]);
    expect(r.totalCount).toBe(1);
    expect(r.totalScorePercent).toBe(100);
  });
});

describe("scoreSimulation — score por categoria", () => {
  it("agrupa por Question.category e calcula o percentual de cada uma", () => {
    const r = scoreSimulation([
      answer(FIXTURES.facilA, true), // Consultas, peso 1, certo
      answer(FIXTURES.facilB, false), // Consultas, peso 1, errado
      answer(FIXTURES.medio, true), // Performance, peso 2, certo
    ]);
    const byCat = Object.fromEntries(r.byCategory.map((c) => [c.category, c.scorePercent]));
    expect(byCat["Consultas"]).toBe(50);
    expect(byCat["Performance"]).toBe(100);
  });
});

describe("scoreSimulation — pontos fortes e fracos", () => {
  it("forte = categoria com score >= 70%", () => {
    const r = scoreSimulation([answer(FIXTURES.medio, true)]); // Performance 100%
    expect(r.strengths).toContain("Performance");
    expect(r.weaknesses).not.toContain("Performance");
  });

  it("fraco = categoria com score < 40%", () => {
    const r = scoreSimulation([answer(FIXTURES.facilA, false), answer(FIXTURES.facilB, false)]); // Consultas 0%
    expect(r.weaknesses).toContain("Consultas");
    expect(r.strengths).not.toContain("Consultas");
  });

  it("categoria entre 40% e 70% não é forte nem fraca (zona sem sinal)", () => {
    // Consultas: 1 certo (peso 1) de 2 (peso 2) = 50%
    const r = scoreSimulation([answer(FIXTURES.facilA, true), answer(FIXTURES.facilB, false)]);
    expect(r.strengths).not.toContain("Consultas");
    expect(r.weaknesses).not.toContain("Consultas");
  });
});

describe("scoreSimulation — nível de recomendação", () => {
  it("25% (< 40) → reforcar-base", () => {
    const r = scoreSimulation([answer(FIXTURES.facilA, true), answer(FIXTURES.dificil, false)]);
    expect(r.totalScorePercent).toBe(25);
    expect(r.recommendationLevel).toBe("reforcar-base");
    expect(r.recommendationLabel).toMatch(/base/i);
  });

  it("40% (limite inferior, inclusivo) → intermediario", () => {
    // medio certo (peso 2) + dificil errado (peso 3) = 2/5 = 40%
    const r = scoreSimulation([answer(FIXTURES.medio, true), answer(FIXTURES.dificil, false)]);
    expect(r.totalScorePercent).toBe(40);
    expect(r.recommendationLevel).toBe("intermediario");
  });

  it("75% (> 70) → pronto", () => {
    const r = scoreSimulation([answer(FIXTURES.facilA, false), answer(FIXTURES.dificil, true)]);
    expect(r.totalScorePercent).toBe(75);
    expect(r.recommendationLevel).toBe("pronto");
    expect(r.recommendationLabel).toMatch(/pronto/i);
  });

  it("100% → pronto", () => {
    const r = scoreSimulation([answer(FIXTURES.facilA, true), answer(FIXTURES.dificil, true)]);
    expect(r.recommendationLevel).toBe("pronto");
  });
});
