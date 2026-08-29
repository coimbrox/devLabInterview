import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import {
  themes,
  stacks,
  questions,
  simulators,
  tracks,
  getThemeBySlug,
  getStackBySlug,
  getQuestionBySlug,
  getQuestionsByTheme,
  getQuestionsByStack,
  getSimulatorBySlug,
  getTrackBySlug,
  scoreSimulation,
  type QuestionAnswer,
} from "@devterview/data";

const PORT = Number(process.env.PORT ?? 4000);

// Em produção, defina WEB_ORIGIN com o domínio do apps/web (ex: https://devterview.app)
// para restringir o CORS. Sem a variável, libera geral (bom pra dev).
const WEB_ORIGIN = process.env.WEB_ORIGIN;
const corsOrigin = WEB_ORIGIN
  ? WEB_ORIGIN.split(",").map((o) => o.trim())
  : true;

function simulatorsForTheme(themeSlug: string) {
  return simulators.filter((s) => s.theme === themeSlug);
}

function simulatorsForStack(stackSlug: string) {
  return simulators.filter((s) => s.stack === stackSlug);
}

export const app = new Elysia()
  .use(cors({ origin: corsOrigin }))
  .get("/api/health", () => ({ ok: true, service: "devterview-api" }))

  // ---------- Themes ----------
  .get("/api/themes", () => themes)
  .get("/api/themes/:slug", ({ params, set }) => {
    const theme = getThemeBySlug(params.slug);
    if (!theme) {
      set.status = 404;
      return { error: "theme_not_found" };
    }
    const themeQuestions = getQuestionsByTheme(theme.slug);
    return {
      theme,
      questions: themeQuestions,
      simulators: simulatorsForTheme(theme.slug),
      relatedStacks: stacks.filter((s) => theme.relatedStacks.includes(s.slug)),
    };
  })

  // ---------- Stacks ----------
  .get("/api/stacks", () => stacks)
  .get("/api/stacks/:slug", ({ params, set }) => {
    const stack = getStackBySlug(params.slug);
    if (!stack) {
      set.status = 404;
      return { error: "stack_not_found" };
    }
    const stackQuestions = getQuestionsByStack(stack.slug);
    return {
      stack,
      questions: stackQuestions,
      simulators: simulatorsForStack(stack.slug),
      relatedThemes: themes.filter((t) => stack.relatedThemes.includes(t.slug)),
    };
  })

  // ---------- Simulators ----------
  .get("/api/simulators", () => simulators)
  .get("/api/simulators/:slug", ({ params, set }) => {
    const simulator = getSimulatorBySlug(params.slug);
    if (!simulator) {
      set.status = 404;
      return { error: "simulator_not_found" };
    }
    const simulatorQuestions = simulator.questionSlugs
      .map((slug) => getQuestionBySlug(slug))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));
    return { simulator, questions: simulatorQuestions };
  })
  .post(
    "/api/simulators/:slug/submit",
    ({ params, body, set }) => {
      const simulator = getSimulatorBySlug(params.slug);
      if (!simulator) {
        set.status = 404;
        return { error: "simulator_not_found" };
      }
      const answers: QuestionAnswer[] = body.answers;
      const result = scoreSimulation(answers);
      return { simulator, result };
    },
    {
      body: t.Object({
        answers: t.Array(
          t.Object({
            questionSlug: t.String(),
            correct: t.Boolean(),
          })
        ),
      }),
    }
  )

  // ---------- Questions (library) ----------
  .get("/api/questions", ({ query }) => {
    let result = questions;
    if (query.theme) result = result.filter((q) => q.theme === query.theme);
    if (query.stack) result = result.filter((q) => q.stack === query.stack);
    if (query.seniority) result = result.filter((q) => q.seniority === query.seniority);
    if (query.answerType) result = result.filter((q) => q.answer_type === query.answerType);

    const page = Number(query.page ?? 1);
    const pageSize = Number(query.pageSize ?? 12);
    const start = (page - 1) * pageSize;
    const paged = result.slice(start, start + pageSize);

    return {
      items: paged,
      total: result.length,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(result.length / pageSize)),
    };
  })
  .get("/api/questions/:slug", ({ params, set }) => {
    const question = getQuestionBySlug(params.slug);
    if (!question) {
      set.status = 404;
      return { error: "question_not_found" };
    }
    const related = question.related_questions
      .map((slug) => getQuestionBySlug(slug))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));
    const followUps = question.follow_up_questions
      .map((slug) => getQuestionBySlug(slug))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));
    return { question, related, followUps };
  })

  // ---------- Tracks ----------
  .get("/api/tracks", () => tracks)
  .get("/api/tracks/:slug", ({ params, set }) => {
    const track = getTrackBySlug(params.slug);
    if (!track) {
      set.status = 404;
      return { error: "track_not_found" };
    }
    const stepSimulators = track.steps.map((step) => ({
      ...step,
      simulator: getSimulatorBySlug(step.simulatorSlug),
    }));
    return { track, steps: stepSimulators };
  })

  // ---------- Search ----------
  .get("/api/search", ({ query }) => {
    const q = (query.q ?? "").toLowerCase().trim();
    if (!q) return { themes: [], stacks: [], questions: [] };
    return {
      themes: themes.filter((t) => t.name.toLowerCase().includes(q)),
      stacks: stacks.filter((s) => s.name.toLowerCase().includes(q)),
      questions: questions.filter((qq) => qq.title.toLowerCase().includes(q)).slice(0, 10),
    };
  })

  .listen(PORT);

console.log(`[devterview-api] rodando em http://localhost:${PORT}`);

export type App = typeof app;
