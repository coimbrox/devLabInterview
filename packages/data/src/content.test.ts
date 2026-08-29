import { describe, expect, it } from "vitest";
import { questions } from "./questions";
import { themes } from "./themes";
import { stacks } from "./stacks";
import { simulators } from "./simulators";
import { tracks } from "./tracks";

const themeSlugs = new Set(themes.map((t) => t.slug));
const stackSlugs = new Set(stacks.map((s) => s.slug));
const questionSlugs = new Set(questions.map((q) => q.slug));
const simulatorSlugs = new Set(simulators.map((s) => s.slug));

describe("integridade referencial do conteúdo", () => {
  it("todo id de pergunta é igual ao slug e é único", () => {
    const seen = new Set<string>();
    for (const q of questions) {
      expect(q.id, `${q.slug}: id !== slug`).toBe(q.slug);
      expect(seen.has(q.slug), `slug duplicado: ${q.slug}`).toBe(false);
      seen.add(q.slug);
    }
  });

  it("toda pergunta aponta para um theme existente e (se houver) um stack existente", () => {
    for (const q of questions) {
      expect(themeSlugs.has(q.theme), `${q.slug}: theme "${q.theme}" não existe`).toBe(true);
      if (q.stack !== null) {
        expect(stackSlugs.has(q.stack), `${q.slug}: stack "${q.stack}" não existe`).toBe(true);
      }
    }
  });

  it("follow_up_questions e related_questions apontam para slugs existentes", () => {
    for (const q of questions) {
      for (const slug of [...q.follow_up_questions, ...q.related_questions]) {
        expect(questionSlugs.has(slug), `${q.slug}: referência "${slug}" não existe`).toBe(true);
      }
    }
  });

  it("multiple_choice tem options com exatamente uma correta; os outros tipos não têm options", () => {
    for (const q of questions) {
      if (q.answer_type === "multiple_choice") {
        expect(q.options, `${q.slug}: multiple_choice sem options`).toBeDefined();
        const correct = (q.options ?? []).filter((o) => o.correct);
        expect(correct.length, `${q.slug}: ${correct.length} alternativas corretas (esperado 1)`).toBe(1);
        expect((q.options ?? []).length, `${q.slug}: poucas alternativas`).toBeGreaterThanOrEqual(2);
      } else {
        expect(q.options, `${q.slug}: ${q.answer_type} não deveria ter options`).toBeUndefined();
      }
    }
  });

  it("relatedStacks / relatedThemes dos metadados apontam para slugs existentes", () => {
    for (const t of themes) {
      for (const s of t.relatedStacks) {
        expect(stackSlugs.has(s), `theme ${t.slug}: relatedStack "${s}" não existe`).toBe(true);
      }
    }
    for (const s of stacks) {
      for (const t of s.relatedThemes) {
        expect(themeSlugs.has(t), `stack ${s.slug}: relatedTheme "${t}" não existe`).toBe(true);
      }
    }
  });
});

describe("integridade dos simuladores e trilhas", () => {
  it("todo questionSlug de um simulador existe, e questionCount bate com a lista", () => {
    for (const sim of simulators) {
      expect(sim.questionSlugs.length, `${sim.slug}: questionCount ${sim.questionCount} != ${sim.questionSlugs.length}`).toBe(
        sim.questionCount,
      );
      for (const slug of sim.questionSlugs) {
        expect(questionSlugs.has(slug), `simulador ${sim.slug}: pergunta "${slug}" não existe`).toBe(true);
      }
    }
  });

  it("todo simulador aponta para theme/stack existente quando não é null", () => {
    for (const sim of simulators) {
      if (sim.theme !== null) {
        expect(themeSlugs.has(sim.theme), `${sim.slug}: theme "${sim.theme}" não existe`).toBe(true);
      }
      if (sim.stack !== null) {
        expect(stackSlugs.has(sim.stack), `${sim.slug}: stack "${sim.stack}" não existe`).toBe(true);
      }
    }
  });

  it("todo passo de trilha referencia um simulador existente", () => {
    for (const track of tracks) {
      for (const step of track.steps) {
        expect(
          simulatorSlugs.has(step.simulatorSlug),
          `trilha ${track.slug}: simulador "${step.simulatorSlug}" não existe`,
        ).toBe(true);
      }
    }
  });
});
