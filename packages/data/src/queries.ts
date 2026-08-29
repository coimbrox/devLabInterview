import { getDb } from "./db";
import { scoreSimulation, type QuestionAnswer, type SimulationResult } from "./scoring";
import type {
  Question,
  QuestionOption,
  Seniority,
  Simulator,
  StackMeta,
  ThemeMeta,
  Track,
} from "./types";

/* ------------------------------------------------------------------ */
/* Mapeamento linha (snake_case) -> tipo do domínio (camelCase)        */
/* ------------------------------------------------------------------ */

type Row = Record<string, unknown>;

function rowToTheme(r: Row): ThemeMeta {
  return {
    slug: r.slug as string,
    name: r.name as string,
    shortDescription: r.short_description as string,
    intro: r.intro as string,
    icon: r.icon as string,
    relatedStacks: (r.related_stacks as string[]) ?? [],
  };
}

function rowToStack(r: Row): StackMeta {
  return {
    slug: r.slug as string,
    name: r.name as string,
    category: r.category as StackMeta["category"],
    shortDescription: r.short_description as string,
    intro: r.intro as string,
    icon: r.icon as string,
    relatedThemes: (r.related_themes as string[]) ?? [],
  };
}

function rowToQuestion(r: Row): Question {
  const options = r.options as QuestionOption[] | null;
  return {
    id: r.slug as string,
    slug: r.slug as string,
    title: r.title as string,
    question: r.question as string,
    expected_answer: r.expected_answer as string,
    short_answer: r.short_answer as string,
    explanation: r.explanation as string,
    category: r.category as string,
    theme: r.theme as string,
    stack: (r.stack as string | null) ?? null,
    difficulty: r.difficulty as Question["difficulty"],
    seniority: r.seniority as Seniority,
    tags: (r.tags as string[]) ?? [],
    answer_type: r.answer_type as Question["answer_type"],
    estimated_time: r.estimated_time as number,
    ...(options ? { options } : {}),
    follow_up_questions: (r.follow_up_questions as string[]) ?? [],
    related_questions: (r.related_questions as string[]) ?? [],
  };
}

function rowToSimulator(r: Row): Simulator {
  return {
    slug: r.slug as string,
    title: r.title as string,
    shortDescription: r.short_description as string,
    intro: r.intro as string,
    theme: (r.theme as string | null) ?? null,
    stack: (r.stack as string | null) ?? null,
    seniority: r.seniority as Seniority,
    questionCount: r.question_count as number,
    estimatedMinutes: r.estimated_minutes as number,
    questionSlugs: (r.question_slugs as string[]) ?? [],
  };
}

function rowToTrack(r: Row): Track {
  return {
    slug: r.slug as string,
    title: r.title as string,
    description: r.description as string,
    seniority: r.seniority as Seniority,
    steps: (r.steps as Track["steps"]) ?? [],
  };
}

function unwrap<T>(data: T | null, error: { message: string } | null, ctx: string): T {
  if (error) throw new Error(`[devterview/data] ${ctx}: ${error.message}`);
  if (data === null) throw new Error(`[devterview/data] ${ctx}: sem dados`);
  return data;
}

/* ------------------------------------------------------------------ */
/* Consultas base                                                      */
/* ------------------------------------------------------------------ */

export async function getThemes(): Promise<ThemeMeta[]> {
  const { data, error } = await getDb().from("themes").select("*").order("sort_order");
  return unwrap(data, error, "getThemes").map(rowToTheme);
}

export async function getThemeBySlug(slug: string): Promise<ThemeMeta | undefined> {
  const { data, error } = await getDb().from("themes").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error(`[devterview/data] getThemeBySlug: ${error.message}`);
  return data ? rowToTheme(data) : undefined;
}

export async function getStacks(): Promise<StackMeta[]> {
  const { data, error } = await getDb().from("stacks").select("*").order("sort_order");
  return unwrap(data, error, "getStacks").map(rowToStack);
}

export async function getStackBySlug(slug: string): Promise<StackMeta | undefined> {
  const { data, error } = await getDb().from("stacks").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error(`[devterview/data] getStackBySlug: ${error.message}`);
  return data ? rowToStack(data) : undefined;
}

export async function getAllSimulators(): Promise<Simulator[]> {
  const { data, error } = await getDb().from("simulators").select("*").order("sort_order");
  return unwrap(data, error, "getAllSimulators").map(rowToSimulator);
}

export async function getSimulatorBySlug(slug: string): Promise<Simulator | undefined> {
  const { data, error } = await getDb().from("simulators").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error(`[devterview/data] getSimulatorBySlug: ${error.message}`);
  return data ? rowToSimulator(data) : undefined;
}

export async function getAllTracks(): Promise<Track[]> {
  const { data, error } = await getDb().from("tracks").select("*").order("sort_order");
  return unwrap(data, error, "getAllTracks").map(rowToTrack);
}

export async function getTrackBySlug(slug: string): Promise<Track | undefined> {
  const { data, error } = await getDb().from("tracks").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error(`[devterview/data] getTrackBySlug: ${error.message}`);
  return data ? rowToTrack(data) : undefined;
}

export async function getQuestionBySlug(slug: string): Promise<Question | undefined> {
  const { data, error } = await getDb().from("questions").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error(`[devterview/data] getQuestionBySlug: ${error.message}`);
  return data ? rowToQuestion(data) : undefined;
}

/** Resolve vários slugs de uma vez, na ordem passada (ignora os que não existem). */
export async function getQuestionsBySlugs(slugs: string[]): Promise<Question[]> {
  if (slugs.length === 0) return [];
  const { data, error } = await getDb().from("questions").select("*").in("slug", slugs);
  const rows = unwrap(data, error, "getQuestionsBySlugs").map(rowToQuestion);
  const bySlug = new Map(rows.map((q) => [q.slug, q]));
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

export async function getQuestions(filters: QuestionFilters = {}): Promise<PagedQuestions> {
  const page = Math.max(1, Number(filters.page ?? 1));
  const pageSize = Math.max(1, Number(filters.pageSize ?? 12));
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = getDb().from("questions").select("*", { count: "exact" }).order("sort_order");
  if (filters.theme) query = query.eq("theme", filters.theme);
  if (filters.stack) query = query.eq("stack", filters.stack);
  if (filters.seniority) query = query.eq("seniority", filters.seniority);
  if (filters.answerType) query = query.eq("answer_type", filters.answerType);

  const { data, error, count } = await query.range(from, to);
  const items = unwrap(data, error, "getQuestions").map(rowToQuestion);
  const total = count ?? items.length;

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

/* ------------------------------------------------------------------ */
/* Consultas compostas (o que cada página/rota precisa)                */
/* ------------------------------------------------------------------ */

async function questionsForTheme(themeSlug: string): Promise<Question[]> {
  const { data, error } = await getDb()
    .from("questions")
    .select("*")
    .eq("theme", themeSlug)
    .order("sort_order");
  return unwrap(data, error, "questionsForTheme").map(rowToQuestion);
}

async function questionsForStack(stackSlug: string): Promise<Question[]> {
  const { data, error } = await getDb()
    .from("questions")
    .select("*")
    .eq("stack", stackSlug)
    .order("sort_order");
  return unwrap(data, error, "questionsForStack").map(rowToQuestion);
}

export interface ThemePage {
  theme: ThemeMeta;
  questions: Question[];
  simulators: Simulator[];
  relatedStacks: StackMeta[];
}

export async function getThemePage(slug: string): Promise<ThemePage | null> {
  const theme = await getThemeBySlug(slug);
  if (!theme) return null;
  const [questions, allSimulators, allStacks] = await Promise.all([
    questionsForTheme(theme.slug),
    getAllSimulators(),
    getStacks(),
  ]);
  return {
    theme,
    questions,
    simulators: allSimulators.filter((s) => s.theme === theme.slug),
    relatedStacks: allStacks.filter((s) => theme.relatedStacks.includes(s.slug)),
  };
}

export interface StackPage {
  stack: StackMeta;
  questions: Question[];
  simulators: Simulator[];
  relatedThemes: ThemeMeta[];
}

export async function getStackPage(slug: string): Promise<StackPage | null> {
  const stack = await getStackBySlug(slug);
  if (!stack) return null;
  const [questions, allSimulators, allThemes] = await Promise.all([
    questionsForStack(stack.slug),
    getAllSimulators(),
    getThemes(),
  ]);
  return {
    stack,
    questions,
    simulators: allSimulators.filter((s) => s.stack === stack.slug),
    relatedThemes: allThemes.filter((t) => stack.relatedThemes.includes(t.slug)),
  };
}

export interface SimulatorPage {
  simulator: Simulator;
  questions: Question[];
}

export async function getSimulatorPage(slug: string): Promise<SimulatorPage | null> {
  const simulator = await getSimulatorBySlug(slug);
  if (!simulator) return null;
  const questions = await getQuestionsBySlugs(simulator.questionSlugs);
  return { simulator, questions };
}

export interface QuestionPage {
  question: Question;
  related: Question[];
  followUps: Question[];
}

export async function getQuestionPage(slug: string): Promise<QuestionPage | null> {
  const question = await getQuestionBySlug(slug);
  if (!question) return null;
  const [related, followUps] = await Promise.all([
    getQuestionsBySlugs(question.related_questions),
    getQuestionsBySlugs(question.follow_up_questions),
  ]);
  return { question, related, followUps };
}

export interface TrackPage {
  track: Track;
  steps: { label: string; simulatorSlug: string; simulator: Simulator | undefined }[];
}

export async function getTrackPage(slug: string): Promise<TrackPage | null> {
  const track = await getTrackBySlug(slug);
  if (!track) return null;
  const sims = await getQuestionsBySlugsSimulators(track.steps.map((s) => s.simulatorSlug));
  return {
    track,
    steps: track.steps.map((step) => ({
      ...step,
      simulator: sims.get(step.simulatorSlug),
    })),
  };
}

async function getQuestionsBySlugsSimulators(slugs: string[]): Promise<Map<string, Simulator>> {
  if (slugs.length === 0) return new Map();
  const { data, error } = await getDb().from("simulators").select("*").in("slug", slugs);
  const rows = unwrap(data, error, "simulators by slug").map(rowToSimulator);
  return new Map(rows.map((s) => [s.slug, s]));
}

export interface HomeData {
  themes: ThemeMeta[];
  stacks: StackMeta[];
  simulators: Simulator[];
  tracks: Track[];
  trending: Question[];
}

export async function getHomeData(): Promise<HomeData> {
  const [themes, stacks, simulators, tracks, trending] = await Promise.all([
    getThemes(),
    getStacks(),
    getAllSimulators(),
    getAllTracks(),
    getQuestions({ pageSize: 6 }),
  ]);
  return { themes, stacks, simulators, tracks, trending: trending.items };
}

export interface SearchResults {
  themes: ThemeMeta[];
  stacks: StackMeta[];
  questions: Question[];
}

export async function search(q: string): Promise<SearchResults> {
  const term = q.toLowerCase().trim();
  if (!term) return { themes: [], stacks: [], questions: [] };
  const pattern = `%${term}%`;
  const db = getDb();
  const [themesRes, stacksRes, questionsRes] = await Promise.all([
    db.from("themes").select("*").ilike("name", pattern).order("sort_order"),
    db.from("stacks").select("*").ilike("name", pattern).order("sort_order"),
    db.from("questions").select("*").ilike("title", pattern).order("sort_order").limit(10),
  ]);
  return {
    themes: (themesRes.data ?? []).map(rowToTheme),
    stacks: (stacksRes.data ?? []).map(rowToStack),
    questions: (questionsRes.data ?? []).map(rowToQuestion),
  };
}

export interface SubmitResult {
  simulator: Simulator;
  result: SimulationResult;
}

/** Resolve as perguntas do simulador e pontua. `scoreSimulation` é puro. */
export async function submitSimulation(
  simulatorSlug: string,
  answers: QuestionAnswer[],
): Promise<SubmitResult | null> {
  const simulator = await getSimulatorBySlug(simulatorSlug);
  if (!simulator) return null;
  const answered = await getQuestionsBySlugs(answers.map((a) => a.questionSlug));
  const result = scoreSimulation(answers, answered);
  return { simulator, result };
}
