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
  {
    slug: "javascript",
    name: "JavaScript",
    category: "linguagem",
    icon: "braces",
    shortDescription: "A linguagem que todo mundo acha que sabe — até a pergunta sobre hoisting, this ou o event loop.",
    intro:
      "JavaScript em entrevista raramente é sobre framework. É sobre os cantos da linguagem que quebram código em produção: hoisting e a temporal dead zone, o valor de `this`, coerção de tipo, closures e a ordem exata entre callback, microtask e macrotask no event loop.",
    relatedThemes: ["frontend", "algoritmos"],
  },
  {
    slug: "python",
    name: "Python",
    category: "linguagem",
    icon: "code",
    shortDescription: "GIL, generators e as pegadinhas de mutabilidade que aparecem em toda entrevista de Python.",
    intro:
      "Entrevista de Python gosta de testar entendimento de modelo de execução: o que o GIL impede (e o que não impede), diferença entre lista e generator em memória, o clássico argumento default mutável, e quando list comprehension ajuda ou atrapalha a legibilidade.",
    relatedThemes: ["backend", "algoritmos"],
  },
  {
    slug: "nextjs",
    name: "Next.js",
    category: "frontend",
    icon: "triangle",
    shortDescription: "SSR, SSG, ISR e a fronteira entre Server e Client Components — onde a maioria erra.",
    intro:
      "Next.js em entrevista testa se você entende as estratégias de renderização (SSR, SSG, ISR) e escolhe a certa por rota, além da linha entre Server e Client Components no App Router: o que roda onde, o que pode virar bundle do cliente, e como o cache de fetch se comporta.",
    relatedThemes: ["frontend", "system-design"],
  },
  {
    slug: "java",
    name: "Java",
    category: "linguagem",
    icon: "coffee",
    shortDescription: "JVM, garbage collector, `equals`/`hashCode` e os contratos que quebram HashMap.",
    intro:
      "Entrevista de Java gosta de contratos e do runtime: por que sobrescrever `equals` sem `hashCode` quebra coleções baseadas em hash, o que o garbage collector faz e o que é uma pausa de GC, `checked` vs `unchecked exception`, e onde `final`, imutabilidade e `Optional` mudam o design.",
    relatedThemes: ["orientacao-objetos", "backend"],
  },
  {
    slug: "go",
    name: "Go",
    category: "linguagem",
    icon: "gopher",
    shortDescription: "Goroutines, channels, o modelo de concorrência CSP e o tratamento explícito de erro.",
    intro:
      "Go em entrevista testa o modelo de concorrência: o que é uma goroutine e como ela difere de uma thread do SO, como channels coordenam sem lock compartilhado ('não comunique compartilhando memória; compartilhe memória comunicando'), quando usar `sync.Mutex` mesmo assim, e por que o erro é um valor de retorno e não uma exceção.",
    relatedThemes: ["backend", "system-design"],
  },
  {
    slug: "aws",
    name: "AWS",
    category: "infra",
    icon: "cloud",
    shortDescription: "EC2 x Lambda x ECS, S3, o modelo de responsabilidade compartilhada e IAM sem estrela.",
    intro:
      "AWS em entrevista não cobra decorar 200 serviços — cobra escolher a computação certa (EC2, ECS/Fargate, Lambda) pelo perfil de carga, entender o modelo de responsabilidade compartilhada, saber o básico de S3 (consistência, classes de storage) e por que políticas IAM devem ser de menor privilégio em vez de `Action: \"*\"`.",
    relatedThemes: ["cloud-devops", "system-design"],
  },
];

export function getStackBySlug(slug: string): StackMeta | undefined {
  return stacks.find((s) => s.slug === slug);
}
