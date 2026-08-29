import type { ThemeMeta } from "./types";

export const themes: ThemeMeta[] = [
  {
    slug: "sql",
    name: "SQL e banco de dados",
    icon: "database",
    shortDescription: "Consultas, modelagem, índices e as perguntas que todo entrevistador de dados faz.",
    intro:
      "Entrevistas de SQL testam se você pensa em conjuntos, não em loops. Espere perguntas sobre JOINs, agregações, índices, normalização e otimização de queries lentas — geralmente com uma tabela na tela e um problema real para resolver ao vivo.",
    relatedStacks: ["postgresql"],
  },
  {
    slug: "system-design",
    name: "System design",
    icon: "network",
    shortDescription: "Como desenhar sistemas que escalam, sem afundar em buzzwords.",
    intro:
      "Não existe resposta certa em system design — existe raciocínio explícito. O entrevistador quer ver como você navega trade-offs: consistência vs. disponibilidade, latência vs. custo, simplicidade vs. escala futura. Comece sempre pelos requisitos antes de desenhar caixas.",
    relatedStacks: ["docker"],
  },
  {
    slug: "frontend",
    name: "Frontend",
    icon: "layout",
    shortDescription: "Renderização, estado, performance e o que realmente acontece no navegador.",
    intro:
      "Entrevistas de frontend combinam fundamentos (event loop, DOM, CSS) com as decisões do dia a dia: como estruturar estado, quando otimizar re-renders, como lidar com dados assíncronos. Frameworks mudam; os fundamentos que aparecem aqui não.",
    relatedStacks: ["react", "typescript"],
  },
  {
    slug: "backend",
    name: "Backend",
    icon: "server",
    shortDescription: "APIs, concorrência, filas e como um serviço se comporta sob carga.",
    intro:
      "Backend é sobre contratos e comportamento sob estresse: como sua API responde a erros, concorrência e picos de tráfego. Espere perguntas sobre design de API, idempotência, transações e os limites entre camadas.",
    relatedStacks: ["nodejs", "postgresql"],
  },
  {
    slug: "comportamental",
    name: "Comportamental / RH",
    icon: "message-circle",
    shortDescription: "Como contar histórias técnicas de um jeito que se lembrem depois.",
    intro:
      "A parte comportamental não é menos técnica — é a prova de que você sabe comunicar decisões técnicas para humanos. Use estrutura (situação, ação, resultado), seja específico com números e nunca esconda um erro real: entrevistadores confiam mais em quem admite o que deu errado.",
    relatedStacks: [],
  },
  {
    slug: "ingles",
    name: "Inglês para entrevista",
    icon: "languages",
    shortDescription: "Desafios em inglês: explicar decisões técnicas e responder RH numa segunda língua.",
    intro:
      "Entrevista técnica em inglês não cobra gramática — cobra a mesma clareza que você teria em português, sob a fricção extra de traduzir na hora. Os desafios abaixo são prompts em inglês para você responder em voz alta: descreva sistemas, defenda trade-offs e conte histórias de projeto usando as estruturas que entrevistadores anglófonos esperam (STAR, \"trade-off first\", pensar alto).",
    relatedStacks: [],
  },
];

export function getThemeBySlug(slug: string): ThemeMeta | undefined {
  return themes.find((t) => t.slug === slug);
}
