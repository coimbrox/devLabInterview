// Camada de acesso ao conteúdo. Hoje o conteúdo é bundlado (arrays TypeScript em
// themes.ts/stacks.ts/... — ver architecture.md), então estas funções são
// síncronas e só filtram os arrays. As formas de retorno espelham o que cada
// página/rota precisa; se um dia o conteúdo voltar pra um banco, só este arquivo
// muda (as assinaturas ficam iguais, com `await` inócuo nos callers).
import { themes } from "./themes";
import { stacks } from "./stacks";
import { questions } from "./questions";
import { simulators } from "./simulators";
import { tracks } from "./tracks";
import { scoreSimulation, type QuestionAnswer, type SimulationResult } from "./scoring";
import type { Question, Simulator, StackMeta, ThemeMeta, Track } from "./types";

/* ------------------------------------------------------------------ */
/* Listas                                                              */
/* ------------------------------------------------------------------ */

export function getThemes(): ThemeMeta[] {
  return themes;
}

export function getStacks(): StackMeta[] {
  return stacks;
}

export function getAllSimulators(): Simulator[] {
  return simulators;
}

export function getAllTracks(): Track[] {
  return tracks;
}

/* ------------------------------------------------------------------ */
/* Perguntas                                                           */
/* ------------------------------------------------------------------ */

export function getQuestionsBySlugs(slugs: string[]): Question[] {
  const bySlug = new Map(questions.map((q) => [q.slug, q]));
  return slugs.map((s) => bySlug.get(s)).filter((q): q is Question => Boolean(q));
}

export interface QuestionFilters {
  theme?: string;
  stack?: string;
  seniority?: string;
  answerType?: string;
  page?: number;
  pageSize?: number;
}

export interface PagedQuestions {
  items: Question[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export function getQuestions(filters: QuestionFilters = {}): PagedQuestions {
  let result = questions;
  if (filters.theme) result = result.filter((q) => q.theme === filters.theme);
  if (filters.stack) result = result.filter((q) => q.stack === filters.stack);
  if (filters.seniority) result = result.filter((q) => q.seniority === filters.seniority);
  if (filters.answerType) result = result.filter((q) => q.answer_type === filters.answerType);

  const page = Math.max(1, Number(filters.page ?? 1));
  const pageSize = Math.max(1, Number(filters.pageSize ?? 12));
  const start = (page - 1) * pageSize;

  return {
    items: result.slice(start, start + pageSize),
    total: result.length,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(result.length / pageSize)),
  };
}

/* ------------------------------------------------------------------ */
/* Páginas compostas                                                   */
/* ------------------------------------------------------------------ */

export interface ThemePage {
  theme: ThemeMeta;
  questions: Question[];
  simulators: Simulator[];
  relatedStacks: StackMeta[];
}

export function getThemePage(slug: string): ThemePage | null {
  const theme = themes.find((t) => t.slug === slug);
  if (!theme) return null;
  return {
    theme,
    questions: questions.filter((q) => q.theme === theme.slug),
    simulators: simulators.filter((s) => s.theme === theme.slug),
    relatedStacks: stacks.filter((s) => theme.relatedStacks.includes(s.slug)),
  };
}

export interface StackPage {
  stack: StackMeta;
  questions: Question[];
  simulators: Simulator[];
  relatedThemes: ThemeMeta[];
}

export function getStackPage(slug: string): StackPage | null {
  const stack = stacks.find((s) => s.slug === slug);
  if (!stack) return null;
  return {
    stack,
    questions: questions.filter((q) => q.stack === stack.slug),
    simulators: simulators.filter((s) => s.stack === stack.slug),
    relatedThemes: themes.filter((t) => stack.relatedThemes.includes(t.slug)),
  };
}

export interface SimulatorPage {
  simulator: Simulator;
  questions: Question[];
}

export function getSimulatorPage(slug: string): SimulatorPage | null {
  const simulator = simulators.find((s) => s.slug === slug);
  if (!simulator) return null;
  return { simulator, questions: getQuestionsBySlugs(simulator.questionSlugs) };
}

export interface QuestionPage {
  question: Question;
  related: Question[];
  followUps: Question[];
}

export function getQuestionPage(slug: string): QuestionPage | null {
  const question = questions.find((q) => q.slug === slug);
  if (!question) return null;
  return {
    question,
    related: getQuestionsBySlugs(question.related_questions),
    followUps: getQuestionsBySlugs(question.follow_up_questions),
  };
}

export interface TrackPage {
  track: Track;
  steps: { label: string; simulatorSlug: string; simulator: Simulator | undefined }[];
}

export function getTrackPage(slug: string): TrackPage | null {
  const track = tracks.find((t) => t.slug === slug);
  if (!track) return null;
  return {
    track,
    steps: track.steps.map((step) => ({
      ...step,
      simulator: simulators.find((s) => s.slug === step.simulatorSlug),
    })),
  };
}

export interface HomeData {
  themes: ThemeMeta[];
  stacks: StackMeta[];
  simulators: Simulator[];
  tracks: Track[];
  trending: Question[];
}

export function getHomeData(): HomeData {
  return {
    themes,
    stacks,
    simulators,
    tracks,
    trending: getQuestions({ pageSize: 6 }).items,
  };
}

export interface SearchResults {
  themes: ThemeMeta[];
  stacks: StackMeta[];
  questions: Question[];
}

export function search(q: string): SearchResults {
  const term = q.toLowerCase().trim();
  if (!term) return { themes: [], stacks: [], questions: [] };
  return {
    themes: themes.filter((t) => t.name.toLowerCase().includes(term)),
    stacks: stacks.filter((s) => s.name.toLowerCase().includes(term)),
    questions: questions.filter((qq) => qq.title.toLowerCase().includes(term)).slice(0, 10),
  };
}

export interface SubmitResult {
  simulator: Simulator;
  result: SimulationResult;
}

/** Resolve as perguntas do simulador e pontua. `scoreSimulation` é puro. */
export function submitSimulation(
  simulatorSlug: string,
  answers: QuestionAnswer[],
): SubmitResult | null {
  const simulator = simulators.find((s) => s.slug === simulatorSlug);
  if (!simulator) return null;
  const answered = getQuestionsBySlugs(answers.map((a) => a.questionSlug));
  return { simulator, result: scoreSimulation(answers, answered) };
}
