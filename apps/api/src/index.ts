import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import {
  getThemes,
  getThemePage,
  getStacks,
  getStackPage,
  getAllSimulators,
  getSimulatorPage,
  submitSimulation,
  getQuestions,
  getQuestionPage,
  getAllTracks,
  getTrackPage,
  search,
} from "@devterview/data";

const PORT = Number(process.env.PORT ?? 4000);

// Em produção, defina WEB_ORIGIN com o domínio do apps/web para restringir o CORS.
// Sem a variável, libera geral (bom pra dev).
const WEB_ORIGIN = process.env.WEB_ORIGIN;
const corsOrigin = WEB_ORIGIN ? WEB_ORIGIN.split(",").map((o) => o.trim()) : true;

export const app = new Elysia()
  .use(cors({ origin: corsOrigin }))
  .get("/api/health", () => ({ ok: true, service: "devterview-api" }))

  // ---------- Themes ----------
  .get("/api/themes", () => getThemes())
  .get("/api/themes/:slug", async ({ params, set }) => {
    const page = await getThemePage(params.slug);
    if (!page) {
      set.status = 404;
      return { error: "theme_not_found" };
    }
    return page;
  })

  // ---------- Stacks ----------
  .get("/api/stacks", () => getStacks())
  .get("/api/stacks/:slug", async ({ params, set }) => {
    const page = await getStackPage(params.slug);
    if (!page) {
      set.status = 404;
      return { error: "stack_not_found" };
    }
    return page;
  })

  // ---------- Simulators ----------
  .get("/api/simulators", () => getAllSimulators())
  .get("/api/simulators/:slug", async ({ params, set }) => {
    const page = await getSimulatorPage(params.slug);
    if (!page) {
      set.status = 404;
      return { error: "simulator_not_found" };
    }
    return page;
  })
  .post(
    "/api/simulators/:slug/submit",
    async ({ params, body, set }) => {
      const outcome = await submitSimulation(params.slug, body.answers);
      if (!outcome) {
        set.status = 404;
        return { error: "simulator_not_found" };
      }
      return outcome;
    },
    {
      body: t.Object({
        answers: t.Array(
          t.Object({
            questionSlug: t.String(),
            correct: t.Boolean(),
          }),
        ),
      }),
    },
  )

  // ---------- Questions (library) ----------
  .get("/api/questions", ({ query }) =>
    getQuestions({
      theme: query.theme,
      stack: query.stack,
      seniority: query.seniority,
      answerType: query.answerType,
      page: query.page ? Number(query.page) : undefined,
      pageSize: query.pageSize ? Number(query.pageSize) : undefined,
    }),
  )
  .get("/api/questions/:slug", async ({ params, set }) => {
    const page = await getQuestionPage(params.slug);
    if (!page) {
      set.status = 404;
      return { error: "question_not_found" };
    }
    return page;
  })

  // ---------- Tracks ----------
  .get("/api/tracks", () => getAllTracks())
  .get("/api/tracks/:slug", async ({ params, set }) => {
    const page = await getTrackPage(params.slug);
    if (!page) {
      set.status = 404;
      return { error: "track_not_found" };
    }
    return page;
  })

  // ---------- Search ----------
  .get("/api/search", ({ query }) => search(query.q ?? ""))

  .listen(PORT);

console.log(`[devterview-api] rodando em http://localhost:${PORT}`);

export type App = typeof app;
