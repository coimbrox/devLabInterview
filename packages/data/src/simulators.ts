import type { Simulator } from "./types";

export const simulators: Simulator[] = [
  {
    slug: "sql-pleno",
    title: "SQL Interview Simulator — Pleno",
    shortDescription: "6 perguntas sobre joins, índices, normalização e window functions.",
    intro:
      "Simulação focada no que mais cai em entrevistas de SQL nível pleno: entendimento de joins, quando um índice ajuda (ou atrapalha), e ferramentas de consulta avançada como window functions.",
    theme: "sql",
    stack: null,
    seniority: "pleno",
    questionCount: 6,
    estimatedMinutes: 18,
    questionSlugs: [
      "sql-joins-tipos",
      "sql-group-by-having",
      "sql-chaves-estrangeiras",
      "sql-indices-quando-usar",
      "sql-normalizacao",
      "sql-window-functions",
    ],
  },
  {
    slug: "react-junior",
    title: "React Interview Simulator — Júnior",
    shortDescription: "5 perguntas sobre fundamentos de React e JavaScript que abrem toda entrevista frontend.",
    intro:
      "Cobre o que um entrevistador espera de quem está começando em React: virtual DOM, closures, event loop e os primeiros sinais de entendimento de hooks.",
    theme: "frontend",
    stack: "react",
    seniority: "junior",
    questionCount: 5,
    estimatedMinutes: 14,
    questionSlugs: [
      "fe-virtual-dom",
      "fe-event-loop",
      "fe-closures",
      "fe-css-especificidade",
      "fe-hooks-useeffect-deps",
    ],
  },
  {
    slug: "system-design-senior",
    title: "System Design Interview Simulator — Sênior",
    shortDescription: "6 problemas abertos de arquitetura: cache, sharding, CAP, rate limiting e feed em escala.",
    intro:
      "Sem múltipla escolha aqui — são cenários abertos para você estruturar o raciocínio como faria numa entrevista real de arquitetura, cobrindo os trade-offs mais cobrados em vagas sênior.",
    theme: "system-design",
    stack: null,
    seniority: "senior",
    questionCount: 6,
    estimatedMinutes: 30,
    questionSlugs: [
      "sd-url-shortener",
      "sd-cache-estrategias",
      "sd-cap-theorem",
      "sd-rate-limiting",
      "sd-database-sharding",
      "sd-design-feed-noticias",
    ],
  },
  {
    slug: "frontend-pleno",
    title: "Frontend Interview Simulator — Pleno",
    shortDescription: "5 perguntas sobre performance, hooks e acessibilidade — o dia a dia de quem já não é júnior.",
    intro:
      "Menos sintaxe, mais decisão: por que um componente re-renderiza, como debugar um useEffect problemático, e o mínimo de acessibilidade que não é opcional.",
    theme: "frontend",
    stack: null,
    seniority: "pleno",
    questionCount: 5,
    estimatedMinutes: 16,
    questionSlugs: [
      "fe-virtual-dom",
      "fe-event-loop",
      "fe-hooks-useeffect-deps",
      "fe-performance-render",
      "fe-acessibilidade-basico",
    ],
  },
  {
    slug: "ingles-tecnico",
    title: "English Technical Interview Simulator",
    shortDescription: "7 desafios em inglês: explicar projeto, defender trade-offs, system design e RH falando em voz alta.",
    intro:
      "Simulação inteira em inglês. Os prompts pedem resposta falada — descreva sistemas, defenda decisões técnicas e conte histórias de projeto usando as estruturas que entrevistadores anglófonos esperam. Autoavaliação: você julga se conseguiu se fazer entender com clareza, não se a gramática estava perfeita.",
    theme: "ingles",
    stack: null,
    seniority: "pleno",
    questionCount: 7,
    estimatedMinutes: 24,
    questionSlugs: [
      "en-walk-me-through-project",
      "en-clarifying-phrases",
      "en-explain-a-tradeoff",
      "en-disagreed-with-teammate",
      "en-investigate-slow-endpoint",
      "en-idiomatic-phrasing",
      "en-system-design-out-loud",
    ],
  },
  {
    slug: "backend-junior",
    title: "Backend Interview Simulator — Júnior",
    shortDescription: "6 perguntas sobre APIs, HTTP e os fundamentos que toda entrevista de backend cobra cedo.",
    intro:
      "Fundamentos de HTTP e design de API — a base que um entrevistador confirma antes de ir para perguntas mais abertas de sistema.",
    theme: "backend",
    stack: null,
    seniority: "junior",
    questionCount: 6,
    estimatedMinutes: 15,
    questionSlugs: [
      "be-metodos-http",
      "be-status-codes",
      "be-api-idempotencia",
      "be-rest-vs-graphql",
      "be-autenticacao-jwt-sessao",
      "be-docker-multi-stage",
    ],
  },
];

export function getSimulatorBySlug(slug: string): Simulator | undefined {
  return simulators.find((s) => s.slug === slug);
}
