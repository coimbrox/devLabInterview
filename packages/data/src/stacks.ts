import type { StackMeta } from "./types";

export const stacks: StackMeta[] = [
  {
    slug: "react",
    name: "React",
    category: "frontend",
    icon: "atom",
    shortDescription: "A biblioteca mais cobrada em entrevistas de frontend — e a mais mal compreendida.",
    intro:
      "Entrevistadores de React raramente perguntam sintaxe. Eles querem saber se você entende o modelo mental: por que componentes re-renderizam, quando usar useEffect (e quando não usar), como o reconciliador decide o que atualizar no DOM.",
    relatedThemes: ["frontend"],
  },
  {
    slug: "nodejs",
    name: "Node.js",
    category: "backend",
    icon: "hexagon",
    shortDescription: "Event loop, streams e como um runtime single-thread lida com I/O concorrente.",
    intro:
      "A pergunta que separa quem só usa Express de quem entende Node é: 'o que acontece quando uma operação bloqueia o event loop?'. Espere perguntas sobre callbacks vs. promises vs. async/await, streams e como escalar um processo single-thread.",
    relatedThemes: ["backend"],
  },
  {
    slug: "typescript",
    name: "TypeScript",
    category: "linguagem",
    icon: "code",
    shortDescription: "Tipos como ferramenta de design de API, não só de correção de bugs.",
    intro:
      "TypeScript em entrevista testa se você usa o sistema de tipos para modelar o domínio ou só para calar o compilador. Union types, generics e narrowing aparecem o tempo todo — geralmente aplicados a um problema real de modelagem.",
    relatedThemes: ["frontend", "backend"],
  },
  {
    slug: "postgresql",
    name: "PostgreSQL",
    category: "banco-de-dados",
    icon: "database",
    shortDescription: "O banco relacional mais cobrado — índices, transações e planos de execução.",
    intro:
      "Além de SQL puro, PostgreSQL específico entra em índices (B-tree vs. GIN), isolamento de transações, EXPLAIN ANALYZE e quando um relacional deixa de ser a escolha certa.",
    relatedThemes: ["sql", "backend"],
  },
  {
    slug: "docker",
    name: "Docker",
    category: "infra",
    icon: "box",
    shortDescription: "Containers, camadas de imagem e o que muda entre 'roda na minha máquina' e produção.",
    intro:
      "Docker em entrevista costuma testar entendimento prático: diferença entre imagem e container, como camadas afetam o tamanho e cache de build, e como orquestrar múltiplos serviços localmente.",
    relatedThemes: ["backend", "system-design"],
  },
];

export function getStackBySlug(slug: string): StackMeta | undefined {
  return stacks.find((s) => s.slug === slug);
}
